import { useEffect, useState } from "react";
import { Button, Col, Container, Row, Table } from "react-bootstrap";
import { FaLongArrowAltRight } from "react-icons/fa";
import { FaMinus } from "react-icons/fa6";
import { IoMdAdd } from "react-icons/io";
import mappa_vuota from "../assets/mappa_vuota.png";
import Monete from "./Monete";

import { getRoutes } from "../api/route";

export default function RouteTable({ loggedIn, startStation, endStation, monete }) {
  const [routeData, setRouteData] = useState([]);
  const [userRoutes, setUserRoutes] = useState([]);

  useEffect(() => {
    const fetchRouteData = async () => {
      try {
        const data = await getRoutes();

        const expandedData = data.flatMap((route) => {
          return [
            {
              rId: `${route.rId}_A`,
              s1: { name: route.s1.name, sId: route.s1.sId },
              s2: { name: route.s2.name, sId: route.s2.sId },
            },
            {
              rId: `${route.rId}_B`,
              s1: { name: route.s2.name, sId: route.s2.sId },
              s2: { name: route.s1.name, sId: route.s1.sId },
            },
          ];
        });

        console.log("Fetched route data:", expandedData);

        setRouteData(expandedData);
      } catch (error) {
        console.error("Error fetching route data:", error);
      }
    };

    if (loggedIn) {
      fetchRouteData();
    }
  }, [loggedIn]);

  return (
    <>
      <Container fluid className="d-flex flex-column align-items-center">
        {!loggedIn && (
          <p className="text-center">
            Effettua il login per iniziare a giocare! :)
          </p>
        )}

        {loggedIn && (
          <>
            <Monete monete={monete} />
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
                          <th>Inizio</th>
                          <th></th>
                          <th>Fine</th>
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
                              <td>{route.s1.name}</td>
                              <td>
                                <FaLongArrowAltRight />
                              </td>
                              <td>{route.s2.name}</td>
                              <td>
                                <Container className="d-flex justify-content-center">
                                  <Button
                                    variant="link"
                                    disabled={isSelected}
                                    onClick={() =>
                                      setUserRoutes((prevRoutes) => {
                                        const alreadyExists = prevRoutes.some(
                                          (r) => r.rId === route.rId,
                                        );
                                        if (alreadyExists) {
                                          return prevRoutes;
                                        }
                                        return [...prevRoutes, route];
                                      })
                                    }
                                  >
                                    <IoMdAdd size={30} />
                                  </Button>

                                  <Button
                                    variant="link"
                                    disabled={!isSelected}
                                    onClick={() =>
                                      setUserRoutes((prevRoutes) =>
                                        prevRoutes.filter(
                                          (r) => r.rId !== route.rId,
                                        ),
                                      )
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
                          {route.s1.name} <FaLongArrowAltRight />{" "}
                          {route.s2.name} <br />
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
                      type="submit"
                      variant="outline-primary"
                      className="mt-3 me-3"
                    >
                      Invia
                    </Button>
                    <Button
                      type="reset"
                      variant="outline-danger"
                      className="mt-3"
                      onClick={() => {
                        setUserRoutes([]);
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
