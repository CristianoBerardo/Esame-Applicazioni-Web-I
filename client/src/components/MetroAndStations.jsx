import { Col, Row } from "react-bootstrap";

export default function MetroAndStations({
  startStation,
  endStation,
  mappa_vuota,
}) {
  return (
    <Col>
      <h2 className="text-center mt-5">Metro</h2>

      <img src={mappa_vuota} alt="Mappa vuota" className="img-fluid mt-3" />
      <Row>
        <p>
          <strong>Stazione di partenza</strong>: {startStation}
        </p>
        <p>
          <strong>Stazione di arrivo</strong>: {endStation}
        </p>
      </Row>
    </Col>
  );
}
