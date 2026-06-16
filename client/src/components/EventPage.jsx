import { useEffect, useState } from "react";
import { Button, Col, Container, Row, Table } from "react-bootstrap";
import { setScore } from "../api/user";
import { NUMERO_MONETE_INIZIALI } from "../config/start_game";
import MessageIfNoLoggedIn from "./MessageIfNoLoggedIn";
import Monete from "./Monete";
import { Link } from "react-router";

export default function EventPage({
  previousUserScore,
  loggedIn,
  userRoutes,
  isUserRoutesValid,
  eventi,
  onRestart,
}) {
  const [visualizeRoute, setVisualizeRoute] = useState([]);
  const [visualizzaEventi, setVisualizzaEventi] = useState([]);
  const [monete, setMonete] = useState(NUMERO_MONETE_INIZIALI);

  // serve per aggiornare il score dopo che sono comparti tutte le tratte una alla volta
  const [visualizzatTutto, setVisualizzatoTutto] = useState(false);

  const setNewScore = async (monete) => {
    try {
      const newScore = monete;
      console.log("New monete:", newScore);
      await setScore({ score: newScore });
    } catch (error) {
      console.error("Error saving score:", error);
    }
  };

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
    let currentMonete = NUMERO_MONETE_INIZIALI;

    const timerId = setInterval(() => {
      if (currentIndex < eventi.length) {
        const elementToAdd = eventi[currentIndex];

        setVisualizzaEventi((prev) => [...prev, elementToAdd]);

        const effect = parseInt(elementToAdd.effect);
        const newMonete = currentMonete + effect;
        currentMonete = newMonete >= 0 ? newMonete : 0;
        setMonete(currentMonete);

        currentIndex++;
      } else {
        clearInterval(timerId);

        // Una volta visualizzato il percorso invio una richiesta al server per salvare lo score

        setVisualizzatoTutto(true);
        setNewScore(currentMonete);
      }
    }, 1000);

    return () => clearInterval(timerId);
  }, [eventi]);

  const handleRestart = () => {
    onRestart();
  };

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
                {/* {setMonete(0)} */}
              </Container>
            )}

            {visualizzatTutto && (
              <>
                <Container className="text-center mt-5">
                  <h3>Il tuo punteggio finale è: {monete} monete</h3>
                </Container>

                <Button
                  variant="outline-primary"
                  as={Link}
                  to = "/"
                  onClick={handleRestart}
                  className="mt-3 text-center"
                >
                  Gioca ancora
                </Button>
              </>
            )}
          </Container>
        </>
      )}
    </>
  );
}
