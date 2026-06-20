import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router";
import { getRandomEvent } from "./api/event";
import { getGame } from "./api/game";
import { getRoutes } from "./api/route";
import { getStation } from "./api/station";
import { getScore, logIn, logOut } from "./api/user";
import "./App.css";
import EventPage from "./components/EventPage";
import LoginForm from "./components/LoginForm";
import MetroMap from "./components/MetroMap";
import NavigationBar from "./components/NavigationBar";
import Ranking from "./components/Ranking";
import Regole from "./components/Regole";
import RouteTable from "./components/RouteTable";
import UrlNotDefined from "./components/UrlNotDefined";
import { PATHS } from "./config/path";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [{ nickname, score }, setUser] = useState({ nickname: "", score: 0 });
  const [startStation, setStartStation] = useState("");
  const [endStation, setEndStation] = useState("");
  const [percorsiPossibili, setPercorsiPossibili] = useState([]);

  const [routeData, setRouteData] = useState([]);
  const [userRoutes, setUserRoutes] = useState([]);

  const [isUserRoutesValid, setIsUserRoutesValid] = useState(false);

  const [eventi, setEventi] = useState([]);

  const [timer, setTimer] = useState(false);

  const [loginError, setLoginError] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (credentials) => {
    try {
      const user = await logIn(credentials);
      setLoggedIn(true);
      setUser({ nickname: user.nickname, score: user.score });
      navigate(PATHS.home);
    } catch (err) {
      setLoginError(true);
    }
  };

  const handleLogout = async () => {
    try {
      await logOut();
      setLoggedIn(false);
      setUser({ nickname: "", score: 0 });
      setLoginError(false);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const setTimeOver = () => {
    setTimer(true);
  };

  const handleRouteSelection = (route) => {
    setUserRoutes((prevRoutes) => {
      const alreadyExists = prevRoutes.some((r) => r.rId === route.rId);
      if (alreadyExists) {
        return prevRoutes;
      }
      return [...prevRoutes, route];
    });
  };

  const handleRouteDeselection = (route) => {
    setUserRoutes((prevRoutes) =>
      prevRoutes.filter((r) => r.rId !== route.rId),
    );
  };

  const removeAllUserRoutes = () => {
    setUserRoutes([]);
  };

  const validateUserRoutes = () => {
    // 1. Estraggo e rendo unici gli ID scelti dall'utente
    const selectedStationsIds = userRoutes.flatMap((route) => [
      route.s1.sId,
      route.s2.sId,
    ]);
    // console.log("Step 1a: ID estratti =", selectedStationsIds);

    const uniqueSelectedRouteIds = [...new Set(selectedStationsIds)];

    const isValid = percorsiPossibili.some((percorso, index) => {
      // console.log(`\nAnalizzando percorsiPossibili[${index}]:`, percorso);

      // Normalizzo il percorso no duplicati
      const uniquePercorso = [...new Set(percorso)];

      // 2. PRIMO CONTROLLO: Hanno la stessa lunghezza?
      if (uniqueSelectedRouteIds.length !== uniquePercorso.length) {
        return false;
      }

      // 3. SECONDO CONTROLLO: Gli elementi combaciano?
      const elementiCombaciano = uniqueSelectedRouteIds.every((userRouteId) => {
        const trovato = uniquePercorso.includes(userRouteId);
        return trovato;
      });

      return elementiCombaciano;
    });

    setIsUserRoutesValid(isValid);
  };

  const fetchEvents = async (eventsNumber) => {
    try {
      const events = await getRandomEvent(eventsNumber);
      setEventi(events);
    } catch (error) {
      console.log("Error fetching events data:", error);
    }
  };

  const fetchGameData = async () => {
    try {
      const gameData = await getGame();
      const stazioneInizio = gameData.stazioneInizioId;
      const stazioneFine = gameData.stazioneFineId;

      const stazioneInizioName = await getStation(stazioneInizio);
      const stazioneFineName = await getStation(stazioneFine);

      setStartStation(stazioneInizioName.name);
      setEndStation(stazioneFineName.name);
      setPercorsiPossibili(gameData.percorsiPossibili);
    } catch (error) {
      console.error("Error fetching game data:", error);
    }
  };

  useEffect(() => {
    if (loggedIn) {
      async function initializeGame() {
        await fetchGameData();
      }
      initializeGame();
    }
  }, [loggedIn]);

  useEffect(() => {
    const fetchRouteData = async () => {
      try {
        const data = await getRoutes();

        const expandedData = data.flatMap((route) => {
          return [
            {
              rId: route.rId,
              s1: { name: route.s1.name, sId: route.s1.sId },
              s2: { name: route.s2.name, sId: route.s2.sId },
            },
          ];
        });

        setRouteData(expandedData);
      } catch (error) {
        console.error("Error fetching route data:", error);
      }
    };

    if (loggedIn) {
      fetchRouteData();
    }
  }, [loggedIn]);

  const handleRestart = async () => {
    setUserRoutes([]);
    setIsUserRoutesValid(false);
    setEventi([]);
    setTimer(false);

    try {
      const updatedUser = await getScore();
      setUser((prevUser) => ({
        ...prevUser,
        score: updatedUser.score,
      }));

      await fetchGameData();
      console.log("fatchGameData");
    } catch (error) {
      console.error(
        "Errore nel recupero dello score aggiornato dal DB:",
        error,
      );
    }
  };
  return (
    <Routes>
      <Route
        element={
          <NavigationBar
            loggedIn={loggedIn}
            handleLogout={handleLogout}
            nickname={nickname}
          />
        }
      >
        <Route
          path={PATHS.home}
          element={<MetroMap loggedIn={loggedIn} onRestart={handleRestart} />}
        />
        <Route
          path={PATHS.percorso}
          element={
            <RouteTable
              loggedIn={loggedIn}
              startStation={startStation}
              endStation={endStation}
              // monete={score}
              routeData={routeData}
              userRoutes={userRoutes}
              handleRouteSelection={handleRouteSelection}
              handleRouteDeselection={handleRouteDeselection}
              removeAllUserRoutes={removeAllUserRoutes}
              validateUserRoutes={validateUserRoutes}
              fetchEvents={fetchEvents}
              timeOver={timer}
              setTimeOver={setTimeOver}
              handleRestart={handleRestart}
              //! PER DEBUG
              percorsiPossibili={percorsiPossibili}
            />
          }
        />
        <Route
          path={PATHS.classifica}
          element={<Ranking loggedIn={loggedIn} nickname={nickname} />}
        />
        <Route path={PATHS.regole} element={<Regole />} />

        <Route
          path={PATHS.login}
          element={
            <LoginForm handleLogin={handleLogin} loginError={loginError} />
          }
        />

        <Route path="*" element={<UrlNotDefined />} />
      </Route>
      <Route
        path={PATHS.eventi}
        element={
          <EventPage
            previousUserScore={score}
            loggedIn={loggedIn}
            userRoutes={userRoutes}
            eventi={eventi}
            isUserRoutesValid={isUserRoutesValid}
            onRestart={handleRestart}
          />
        }
      />
    </Routes>
  );
}

export default App;
