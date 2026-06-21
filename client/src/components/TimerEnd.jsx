import { Button, Container } from "react-bootstrap";
import { Link } from "react-router";
import { PATHS } from "../config/path";

export default function TimerEnd({
  handleRestart,
  messaggio = "Non hai più tempo a disposizione, ricomincia il gioco da capo! :)",
}) {
  return (
    <>
      <Container className="d-flex justify-content-center">
        <h3 className="text-center text-danger">{messaggio}</h3>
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
  );
}
