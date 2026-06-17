import { Fragment } from "react";
import { Button, Col, Container, Row, Table } from "react-bootstrap";
import { FaArrowsLeftRight, FaMinus } from "react-icons/fa6";
import { IoMdAdd } from "react-icons/io";
import { useNavigate } from "react-router";
import mappa_vuota from "../assets/mappa_vuota.png";
import { PATHS } from "../config/path";
import { NUMERO_MONETE_INIZIALI } from "../config/start_game";
import Monete from "./Monete";

// import { getRoutes } from "../api/route";
import { Link } from "react-router";

import MessageIfNoLoggedIn from "./MessageIfNoLoggedIn";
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
  fetchEvents,
  setTimeOver,
  timeOver,
  handleRestart,
  //! PER DEBUG
  percorsiPossibili,
}) {
  const navigate = useNavigate();

  const handleTimerOver = () => {
    validateUserRoutes();
    fetchEvents(userRoutes.length);
    setTimeOver();
    navigate(PATHS.eventi);
  };

  //! NOTA LE STAZIONI SONO BIDIREZIONALI E POSSONO ESSERE SELEZIONATE SOLO UNA VOLTA
  return (
    <>
      {timeOver ? (
        <>
          <Container className="d-flex justify-content-center">
            <p className="text-center text-danger">
              Non hai più tempo a disposizione, ricomincia il gioco da capo! :)
            </p>
          </Container>
          <Container className="d-flex justify-content-center">
            <Button
              as={Link}
              to={PATHS.home}
              variant="outline-primary"
              onClick={handleRestart}
            >
              Ricomincia
            </Button>
          </Container>
        </>
      ) : (
        <>
          <p>
            percorsi possibili:
            {percorsiPossibili.map((percorso, index) => (
              <Fragment key={index}>
                {percorso.map((indice, subIndex) => (
                  <span key={subIndex}> {indice} </span>
                ))}
                {/* Renderizza il separatore solo se non è l'ultimo elemento */}
                {index < percorsiPossibili.length - 1 && <p></p>}
              </Fragment>
            ))}
          </p>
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
                    <h2 className="text-center mt-5">Metro</h2>

                    <img
                      src={mappa_vuota}
                      alt="Mappa vuota"
                      className="img-fluid mt-3"
                    />
                    <Row>
                      <p>
                        <strong>Stazione di partenza</strong>: {startStation}
                      </p>
                      <p>
                        <strong>Stazione di arrivo</strong>: {endStation}
                      </p>
                    </Row>
                  </Col>
                  <Col>
                    <h2 className="text-center mt-5 mb-3">Selezione rotte</h2>
                    <div style={{ maxHeight: "550px", overflowY: "auto" }}>
                      <Container className="d-flex justify-content-end">
                        <Table hover className="mt-4">
                          <thead>
                            <tr>
                              <th>Stazione 1</th>
                              <th></th>
                              <th>Stazione 2</th>
                              <th>Aggiungi rotta</th>
                            </tr>
                          </thead>
                          <tbody>
                            {routeData.map((route) => {
                              // verifico se questa rotta è già presente nell'array dell'utente
                              const isSelected = userRoutes.some(
                                (r) => r.rId === route.rId,
                              );

                              return (
                                // se presente metto "table-secondary"
                                <tr
                                  key={route.rId}
                                  className={
                                    isSelected
                                      ? "table-secondary text-muted"
                                      : ""
                                  }
                                >
                                  <td>
                                    {route.s1.name}{" "}
                                    <strong> {route.s1.sId}</strong>
                                  </td>
                                  <td>
                                    <FaArrowsLeftRight />
                                  </td>
                                  <td>
                                    {route.s2.name}{" "}
                                    <strong> {route.s2.sId}</strong>
                                  </td>
                                  <td>
                                    <Container className="d-flex justify-content-center">
                                      <Button
                                        variant="link"
                                        disabled={isSelected}
                                        onClick={() =>
                                          // setUserRoutes((prevRoutes) => {
                                          //   const alreadyExists = prevRoutes.some(
                                          //     (r) => r.rId === route.rId,
                                          //   );
                                          //   if (alreadyExists) {
                                          //     return prevRoutes;
                                          //   }
                                          //   return [...prevRoutes, route];
                                          // })
                                          handleRouteSelection(route)
                                        }
                                      >
                                        <IoMdAdd size={30} />
                                      </Button>

                                      <Button
                                        variant="link"
                                        disabled={!isSelected}
                                        onClick={() =>
                                          // setUserRoutes((prevRoutes) =>
                                          //   prevRoutes.filter(
                                          //     (r) => r.rId !== route.rId,
                                          //   ),
                                          // )
                                          handleRouteDeselection(route)
                                        }
                                      >
                                        <FaMinus size={30} className="ms-3" />
                                      </Button>
                                    </Container>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </Table>
                      </Container>
                    </div>
                  </Col>
                  <Col className="d-flex flex-column pb-4">
                    <h2 className="text-center mt-5 mb-5">
                      Rotte selezionate:
                    </h2>
                    <Row>
                      <div style={{ maxHeight: "450px", overflowY: "auto" }}>
                        <Container className="d-flex flex-column align-items-center">
                          {userRoutes.map((route) => (
                            <span key={route.rId} className="ms-2">
                              {route.s1.name} <FaArrowsLeftRight />{" "}
                              {route.s2.name} <br />
                            </span>
                          ))}

                          {userRoutes.length === 0 && (
                            <p className="text-muted">
                              Nessuna rotta selezionata.
                            </p>
                          )}
                        </Container>
                      </div>
                    </Row>
                    <Row className="mt-auto">
                      <Container className="d-flex justify-content-center mt-4">
                        <Button
                          as={Link}
                          to={PATHS.eventi}
                          type="submit"
                          variant="outline-primary"
                          className="mt-3 me-3"
                          onClick={() => {
                            validateUserRoutes();
                            fetchEvents(userRoutes.length); // Fetch events based on selected routes
                            setTimeOver();
                          }}
                        >
                          Invia
                        </Button>
                        <Button
                          type="reset"
                          variant="outline-danger"
                          className="mt-3"
                          onClick={() => {
                            // setUserRoutes([]);
                            removeAllUserRoutes();
                          }}
                        >
                          Cancella
                        </Button>
                      </Container>
                    </Row>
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
