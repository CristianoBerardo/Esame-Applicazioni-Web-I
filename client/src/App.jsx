import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import { Route, Routes, useNavigate } from "react-router";
import { logIn } from "./api/user";
import LoginForm from "./components/LoginForm";
import NavigationBar from "./components/NavigationBar";
import Ranking from "./components/Ranking";
import Regole from "./components/Regole";
import Monete from "./components/Monete";
import RouteTable from "./components/RouteTable";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [{ nickname, score }, setUser] = useState({ nickname: "", score: 0 });
  const [startStation, setStartStation] = useState("Stazione prova 1");
  const [endStation, setEndStation] = useState("Stazione prova 2");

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

  // useEffect(() => {
  //   const checkAuth = async () => {
  //     try {
  //       const user = await getUserInfo();
  //       setLoggedIn(true);
  //       setUser(user);
  //     } catch (error) {
  //       console.warn(error);
  //     }
  //   };
  //   checkAuth();
  // }, []);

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
            <>
              <Monete monete={score} />
              <RouteTable loggedIn={loggedIn} startStation={startStation} endStation={endStation} />
            </>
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
