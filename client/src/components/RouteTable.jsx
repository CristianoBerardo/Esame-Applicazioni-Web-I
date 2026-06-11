import { Fragment } from "react";
import { Button, Col, Container, Row, Table } from "react-bootstrap";
import { FaArrowsLeftRight, FaMinus } from "react-icons/fa6";
import { IoMdAdd } from "react-icons/io";
import mappa_vuota from "../assets/mappa_vuota.png";
import Monete from "./Monete";
import { NUMERO_MONETE_INIZIALI } from "../config/start_game";

// import { getRoutes } from "../api/route";
import { Link } from "react-router";

export default function RouteTable({
  loggedIn,
  startStation,
  endStation,
  // monete,
  routeData,
  userRoutes,
  handleRouteSelection,
  handleRouteDeselection,
  removeAllUserRoutes,
  validateUserRoutes,
  fetchEvents,
  //! PER DEBUG
  percorsiPossibili,
}) {
  // ! PASSATE in App.jsx
  // const [routeData, setRouteData] = useState([]);
  // const [aa, setUserRoutes] = useState([]);

  // useEffect(() => {
  //   const fetchRouteData = async () => {
  //     try {
  //       const data = await getRoutes();

  //       const expandedData = data.flatMap((route) => {
  //         return [
  //           {
  //             rId: `${route.rId}_A`,
  //             s1: { name: route.s1.name, sId: route.s1.sId },
  //             s2: { name: route.s2.name, sId: route.s2.sId },
  //           },
  //           // * Le specifiche dicono che sono bidirezionali
  //           // {
  //           //   rId: `${route.rId}_B`,
  //           //   s1: { name: route.s2.name, sId: route.s2.sId },
  //           //   s2: { name: route.s1.name, sId: route.s1.sId },
  //           // },
  //         ];
  //       });

  //       console.log("Fetched route data:", expandedData);

  //       setRouteData(expandedData);
  //     } catch (error) {
  //       console.error("Error fetching route data:", error);
  //     }
  //   };

  //   if (loggedIn) {
  //     fetchRouteData();
  //   }
  // }, [loggedIn]);

  //! NOTA LE STAZIONI SONO BIDIREZIONALI E POSSONO ESSERE SELEZIONATE SOLO UNA VOLTA
  return (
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
        {!loggedIn && (
          <p className="text-center">
            Effettua il login per iniziare a giocare! :)
          </p>
        )}

        {loggedIn && (
          <>
            <Monete monete={NUMERO_MONETE_INIZIALI} />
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
                                isSelected ? "table-secondary text-muted" : ""
                              }
                            >
                              <td>
                                {route.s1.name} <strong> {route.s1.sId}</strong>
                              </td>
                              <td>
                                <FaArrowsLeftRight />
                              </td>
                              <td>
                                {route.s2.name} <strong> {route.s2.sId}</strong>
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
                <h2 className="text-center mt-5 mb-5">Rotte selezionate:</h2>
                <Row>
                  <div style={{ maxHeight: "450px", overflowY: "auto" }}>
                    <Container className="d-flex flex-column align-items-center">
                      {userRoutes.map((route) => (
                        <span key={route.rId} className="ms-2">
                          {route.s1.name} <FaArrowsLeftRight /> {route.s2.name}{" "}
                          <br />
                        </span>
                      ))}

                      {userRoutes.length === 0 && (
                        <p className="text-muted">Nessuna rotta selezionata.</p>
                      )}
                    </Container>
                  </div>
                </Row>
                <Row className="mt-auto">
                  <Container className="d-flex justify-content-center mt-4">
                    <Button
                      as={Link}
                      to="/events"
                      type="submit"
                      variant="outline-primary"
                      className="mt-3 me-3"
                      onClick={() => {
                        validateUserRoutes();
                        fetchEvents(userRoutes.length); // Fetch events based on selected routes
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
  );
}
