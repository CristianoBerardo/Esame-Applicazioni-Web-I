import { Col, Container, Row } from "react-bootstrap";
import { useNavigate } from "react-router";
import mappa_vuota from "../assets/mappa_vienna_semplificata_vuota.png";
import { DEBUG_MODE } from "../config/debug_mode";
import { PATHS } from "../config/path";
import { NUMERO_MONETE_INIZIALI } from "../config/start_game";
import Monete from "./Monete";
import TimerEnd from "./TimerEnd";

import SelectionRoutes from "./SelectRoutes";

import PercorsiPossibili from "./Debug/PercorsiPossibili";
import MessageIfNoLoggedIn from "./MessageIfNoLoggedIn";
import MetroAndStations from "./MetroAndStations";
import SelectedRoutes from "./SelectedRoutes";
import Timer from "./Timer";

export default function RouteTable({
  loggedIn,
  startStation,
  endStation,
  routeData,
  userRoutes,
  handleRouteSelection,
  handleRouteDeselection,
  removeAllUserRoutes,
  validateUserRoutes,
  // fetchEvents,
  setTimeOver,
  timeOver,
  handleRestart,
  // ! PER DEBUG
  percorsiPossibili,
}) {
  const navigate = useNavigate();

  const handleTimerOver = () => {
    validateUserRoutes();
    // fetchEvents(userRoutes.length);
    setTimeOver();
    navigate(PATHS.eventi);
  };

  return (
    <>
      {timeOver ? (
        <TimerEnd handleRestart={handleRestart} />
      ) : (
        <>
          {DEBUG_MODE && (
            <PercorsiPossibili percorsiPossibili={percorsiPossibili} />
          )}
          <Container fluid className="d-flex flex-column align-items-center">
            {!loggedIn && <MessageIfNoLoggedIn />}

            {loggedIn && (
              <>
                <Container className="d-flex justify-content-end gap-3 mt-4 pr-4">
                  <Monete monete={NUMERO_MONETE_INIZIALI} />
                  <Timer handleTimerOver={handleTimerOver} />
                </Container>

                <Row>
                  <Col>
                    <MetroAndStations
                      startStation={startStation}
                      endStation={endStation}
                      mappa_vuota={mappa_vuota}
                    />
                  </Col>

                  <Col>
                    <SelectionRoutes
                      routeData={routeData}
                      userRoutes={userRoutes}
                      handleRouteSelection={handleRouteSelection}
                      handleRouteDeselection={handleRouteDeselection}
                    />
                  </Col>

                  <Col className="d-flex flex-column pb-4">
                    <SelectedRoutes
                      userRoutes={userRoutes}
                      validateUserRoutes={validateUserRoutes}
                      // fetchEvents={fetchEvents}
                      setTimeOver={setTimeOver}
                      removeAllUserRoutes={removeAllUserRoutes}
                    />
                  </Col>
                </Row>
              </>
            )}
          </Container>
        </>
      )}
    </>
  );
}
