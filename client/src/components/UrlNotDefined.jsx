import { Container } from "react-bootstrap";
import underConstruction from "../assets/under-construction.png";

export default function UrlNotDefined() {
  return (
    <Container className="d-flex flex-column align-items-center justify-content-center">
      <img src={underConstruction} alt="URL non definita" style={{ width: "40%" }} />
    </Container>
  );
}
