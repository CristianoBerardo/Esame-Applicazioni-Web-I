import { Button, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router";
import mappa_vienna from "../assets/mappa_vienna_semplificata.png";
import metro from "../assets/metro.png";
import { PATHS } from "../config/path";
import MessageIfNoLoggedIn from "./MessageIfNoLoggedIn";

export default function MetroMap({ loggedIn, handleRestart }) {
  return (
    <>
      {!loggedIn && <MessageIfNoLoggedIn />}
      {loggedIn && (
        <Container fluid className="d-flex flex-column align-items-center">
          <Row>
            <Col className="d-flex flex-column align-items-center col-7">
              <h2 className="mt-4 text-center">
                Mappa Metropolitana di Vienna
              </h2>
              <img
                src={mappa_vienna}
                alt="Mappa vienna"
                className="img-fluid mt-3"
                style={{ width: "45%" }}
              />
            </Col>
            <Col className="d-flex flex-column justify-content-center align-items-center">
              <img
                src={metro}
                alt="Metro"
                className="img-fluid"
                style={{ width: "50%" }}
              />
              <Container className="d-flex flex-column align-items-center mt-3 w-75">
                <p>
                  Benvenuto nel gioco "Corsa Critica: Vienna"! In questa
                  avventura, dovrai affrontare sfide e prendere decisioni
                  strategiche per completare il tuo percorso attraverso la
                  città.
                  <br />
                  <br />
                  Osserva attentamente la mappa per ricordati quante più
                  stazioni possibili.
                  <br />
                  <br />
                  Clicca "Inizia partita" per iniziare la tua avventura e
                  dimostrare le tue abilità di navigazione!
                </p>
              </Container>
              <Button
                as={Link}
                to={PATHS.percorso}
                variant="outline-primary"
                className="mt-3"
                onClick={handleRestart}
              >
                Inizia partita
              </Button>
            </Col>
          </Row>
        </Container>
      )}
    </>
  );
}
