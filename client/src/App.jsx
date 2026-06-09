import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router";
import { getGame } from "./api/game";
import { getStation } from "./api/station";
import { logIn } from "./api/user";
import "./App.css";
import LoginForm from "./components/LoginForm";
import MetroMap from "./components/MetroMap";
import NavigationBar from "./components/NavigationBar";
import Ranking from "./components/Ranking";
import Regole from "./components/Regole";
import RouteTable from "./components/RouteTable";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [{ nickname, score }, setUser] = useState({ nickname: "", score: 0 });
  const [startStation, setStartStation] = useState("");
  const [endStation, setEndStation] = useState("");
  const [percorsiPossibili, setPercorsiPossibili] = useState([]);

  const navigate = useNavigate();

  const handleLogin = async (credentials) => {
    try {
      const user = await logIn(credentials);
      setLoggedIn(true);
      setUser({ nickname: user.nickname, score: user.score });
      navigate("/");
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setUser({ nickname: "", score: 0 });
  };

  const fetchGameData = async () => {
    try {
      const gameData = await getGame();
      const stazioneInizio = gameData.stazioneInizioId;
      const stazioneFine = gameData.stazioneFineId;

      console.log("Game data fetched:", gameData);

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
          path="/"
          element={
            <MetroMap loggedIn={loggedIn} />
            // <>
            //   <Monete monete={score} />
            //   <RouteTable
            //     loggedIn={loggedIn}
            //     startStation={startStation}
            //     endStation={endStation}
            //   />
            // </>
          }
        />
        <Route
          path="/percorso"
          element={
            <RouteTable
              loggedIn={loggedIn}
              startStation={startStation}
              endStation={endStation}
              monete={score}
            />
          }
        />
        <Route path="/classifica" element={<Ranking loggedIn={loggedIn} />} />
        <Route path="/regole" element={<Regole />} />
        <Route
          path="/login"
          element={<LoginForm handleLogin={handleLogin} />}
        />
      </Route>
    </Routes>
  );
}

export default App;
