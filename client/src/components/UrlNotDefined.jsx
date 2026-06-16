import { Container } from "react-bootstrap";
import closed from "../assets/closed.png";

export default function UrlNotDefined() {
  return (
    <Container     className="d-flex flex-column align-items-center justify-content-center">
      <img
        src={closed}
        alt="URL non definita"
        style={{ width: "40%" }}
      />
    </Container>
  );
}
