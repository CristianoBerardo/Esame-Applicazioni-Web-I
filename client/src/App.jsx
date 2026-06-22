import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router";
import { getGame, submitGame } from "./api/game";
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

  const [stazioneInizioId, setStazioneInizioId] = useState("");
  const [stazioneFineId, setStazioneFineId] = useState("");

  const [remainingCoins, setRemainingCoins] = useState(0);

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

  const validateUserRoutes = async () => {
    // array di coppie di percorsi  [{1-5},{5-10}]

    // const soloIds = userRoutes.flatMap((route) => [route.s1.sId, route.s2.sId]);
    const response = await submitGame({
      stazionePartenza: stazioneInizioId,
      stazioneArrivo: stazioneFineId,
      tratteSelezionateUtente: userRoutes,
    });
    // in response ho
    // isValid -> booleano per dire se è valido o meno
    // events; -> contine un evento id, nome, effetto + il remaining coins
    // remainingCoins; -> final score/coins
    console.log("Response from server:", response);

    setIsUserRoutesValid(response.isValid);
    setEventi(response.events);
    setRemainingCoins(response.remainingCoins);

    // if (DEBUG_MODE) {
    //   console.log(userRoutes);
    // }

    // if (userRoutes.length === 0) {
    //   setIsUserRoutesValid(false);
    //   return;
    // }

    // // array di array di percorsi possibili [[1,5,10],[1,6,10]]
    // // console.log("Percorsi possibili:", percorsiPossibili);

    // // Controllo stazione di partenza
    // if (
    //   userRoutes[0].s1.sId !== percorsiPossibili[0][0] &&
    //   userRoutes[0].s2.sId !== percorsiPossibili[0][0]
    // ) {
    //   if (DEBUG_MODE) {
    //     console.log("Controllo stazione di partenza fallito");
    //   }
    //   setIsUserRoutesValid(false);
    //   return;
    // }

    // // Controllo stazione di arrivo
    // if (
    //   userRoutes[userRoutes.length - 1].s1.sId !==
    //     percorsiPossibili[percorsiPossibili.length - 1][
    //       percorsiPossibili[percorsiPossibili.length - 1].length - 1
    //     ] &&
    //   userRoutes[userRoutes.length - 1].s2.sId !==
    //     percorsiPossibili[percorsiPossibili.length - 1][
    //       percorsiPossibili[percorsiPossibili.length - 1].length - 1
    //     ]
    // ) {
    //   if (DEBUG_MODE) {
    //     console.log("Controllo stazione di arrivo fallito");
    //   }
    //   setIsUserRoutesValid(false);
    //   return;
    // }

    // const filteredPercorsiPossibili = percorsiPossibili.filter(
    //   (percorso) => percorso.length === userRoutes.length + 1,
    // );

    // if (DEBUG_MODE) {
    //   console.log("Percorsi possibili filtrati:", filteredPercorsiPossibili);
    // }

    // if (filteredPercorsiPossibili.length === 0) {
    //   if (DEBUG_MODE) {
    //     console.log(
    //       "Nessun percorso possibile corrisponde alla lunghezza dei percorsi utente",
    //     );
    //   }
    //   setIsUserRoutesValid(false);
    //   return;
    // }

    // let indexTrattoUtente = 0;
    // let flag_percorso_valido = true;
    // for (const percorsoPossibile of filteredPercorsiPossibili) {
    //   for (
    //     let index = 0;
    //     index < percorsoPossibile.length - 1;
    //     index++, indexTrattoUtente++
    //   ) {
    //     flag_percorso_valido = true;
    //     // controllo le coppie

    //     const stazione1 = userRoutes[indexTrattoUtente].s1.sId;
    //     const stazione2 = userRoutes[indexTrattoUtente].s2.sId;

    //     const primaStazionePercorsoPossibile = percorsoPossibile[index];
    //     const secondaStazionePercorsoPossibile = percorsoPossibile[index + 1];

    //     if (DEBUG_MODE) {
    //       console.log(
    //         `Controllo coppia utente (${stazione1}, ${stazione2}) con percorso possibile (${primaStazionePercorsoPossibile}, ${secondaStazionePercorsoPossibile})\n`,
    //       );
    //     }

    //     if (
    //       (stazione1 === primaStazionePercorsoPossibile &&
    //         stazione2 === secondaStazionePercorsoPossibile) ||
    //       (stazione1 === secondaStazionePercorsoPossibile &&
    //         stazione2 === primaStazionePercorsoPossibile)
    //     ) {
    //       if (DEBUG_MODE) {
    //         console.log("Coppia utente valida");
    //       }
    //     } else {
    //       flag_percorso_valido = false;
    //       break;

    //       // altrimenti se non faccio brake non mi controlla tutti gli altri possibili percorsi esistenti possibili

    //       // setIsUserRoutesValid(false);
    //       // return;
    //     }
    //   }
    // }

    // if (flag_percorso_valido) setIsUserRoutesValid(true);
    // else setIsUserRoutesValid(false);
  };

  // const fetchEvents = async (eventsNumber) => {
  //   try {
  //     const events = await getRandomEvent(eventsNumber);
  //     setEventi(events);
  //   } catch (error) {
  //     console.log("Error fetching events data:", error);
  //   }
  // };

  const fetchGameData = async () => {
    try {
      const gameData = await getGame();
      const stazioneInizio = gameData.stazioneInizioId;
      setStazioneInizioId(stazioneInizio);
      const stazioneFine = gameData.stazioneFineId;
      setStazioneFineId(stazioneFine);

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
              // fetchEvents={fetchEvents}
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
            loggedIn={loggedIn}
            userRoutes={userRoutes}
            eventi={eventi}
            remainingCoins={remainingCoins}
            isUserRoutesValid={isUserRoutesValid}
            onRestart={handleRestart}
          />
        }
      />
    </Routes>
  );
}

export default App;
