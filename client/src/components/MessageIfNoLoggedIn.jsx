import { Col, Container, Row } from "react-bootstrap";
import login from "../assets/login.png";
import stop from "../assets/stop.png";

export default function MessageIfNoLoggedIn({
  messaggio = "Effettua il Sign In per iniziare a giocare!",
}) {
  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center"
      style={{ height: "80vh" }}
    >
      <Col>
        <Row className="d-flex justify-content-center align-items-center mb-4">
          <img
            src={stop}
            alt="Stop"
            className="mx-3"
            style={{ width: "400px", height: "400px" }}
          />
        </Row>

        <Row className="d-flex justify-content-center align-items-center mb-4">
          <h1 className="text-center">{messaggio}</h1>
          <img
            src={login}
            alt="sign-in"
            className="mx-3"
            style={{ width: "200px", height: "200px" }}
          />
        </Row>
      </Col>
    </Container>
  );
}
