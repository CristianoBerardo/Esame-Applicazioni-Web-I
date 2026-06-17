import { Button, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router";
import mappa_vienna from "../assets/mappa_vienna.png";
import { PATHS } from "../config/path";
import MessageIfNoLoggedIn from "./MessageIfNoLoggedIn";

export default function MetroMap({ loggedIn }) {
  return (
    <>
      {!loggedIn && <MessageIfNoLoggedIn />}
      {loggedIn && (
        <>
          <Col className="d-flex flex-column align-items-center">
            <Row>
              <Container
                fluid
                className="d-flex flex-column align-items-center p-0"
              >
                <img
                  src={mappa_vienna}
                  alt="Mappa vienna"
                  className="img-fluid mt-3"
                  style={{ width: "80%", height: "auto" }}
                />
              </Container>
            </Row>
            <Row>
              <Container fluid className="d-flex justify-content-center p-0">
                <Button
                  as={Link}
                  to={PATHS.percorso}
                  variant="outline-primary"
                  className="mt-3"
                >
                  Inizia partita
                </Button>
              </Container>
            </Row>
          </Col>
        </>
      )}
    </>
  );
}
