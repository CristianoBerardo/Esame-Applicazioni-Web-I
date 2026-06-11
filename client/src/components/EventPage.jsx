import { useEffect, useState } from "react";
import { Col, Container, Row, Table } from "react-bootstrap";
import MessageIfNoLoggedIn from "./MessageIfNoLoggedIn";
import Monete from "./Monete";
import { NUMERO_MONETE_INIZIALI } from "../config/start_game";

export default function EventPage({
  loggedIn,
  userRoutes,
  isUserRoutesValid,
  eventi,
}) {
  const [visualizeRoute, setVisualizeRoute] = useState([]);
  const [visualizzaEventi, setVisualizzaEventi] = useState([]);
  const [monete, setMonete] = useState(NUMERO_MONETE_INIZIALI);

  useEffect(() => {
    let currentIndex = 0;
    const timerId = setInterval(() => {
      if (currentIndex < userRoutes.length) {
        const elementToAdd = userRoutes[currentIndex];

        setVisualizeRoute((prev) => [...prev, elementToAdd]);

        currentIndex++;
      } else {
        clearInterval(timerId);
      }
    }, 1000);

    return () => clearInterval(timerId);
  }, [userRoutes]);

  useEffect(() => {
    let currentIndex = 0;
    const timerId = setInterval(() => {
      if (currentIndex < eventi.length) {
        const elementToAdd = eventi[currentIndex];

        setVisualizzaEventi((prev) => [...prev, elementToAdd]);

        const effect = parseInt(elementToAdd.effect);
        setMonete((prev) => {
          const newMonete = prev + effect;
          return newMonete >= 0 ? newMonete : 0;
        });

        currentIndex++;
      } else {
        clearInterval(timerId);
      }
    }, 1000);

    return () => clearInterval(timerId);
  }, [eventi]);

  return (
    <>
      {!loggedIn && <MessageIfNoLoggedIn />}
      {loggedIn && (
        <>
        <Monete monete={monete} />
          <Container>
            {isUserRoutesValid ? (
              <Container>
                <Row>
                  <Col>
                    <Table striped bordered hover>
                      <thead>
                        <tr>
                          <th>Station 1</th>
                          <th>Station 2</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visualizeRoute.map((route) => (
                          <tr>
                            <td>
                              {route.s1.name} - {route.s1.sId}
                            </td>
                            <td>
                              {route.s2.name} - {route.s2.sId}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Col>
                  <Col>
                    <Table striped bordered hover>
                      <thead>
                        <tr>
                          <th>Evento</th>
                          <th>Punti</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visualizzaEventi.map((event) => (
                          <tr>
                            <td>{event.description}</td>
                            <td>{event.effect}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Col>
                </Row>
              </Container>
            ) : (
              <Container>
                <p>"Percorso non valido. Hai perso tutte le monete!"</p>
                {setMonete(0)}
              </Container>
            )}
          </Container>
        </>
      )}
    </>
  );
}
