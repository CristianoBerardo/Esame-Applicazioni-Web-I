import { PiCoinsThin } from "react-icons/pi";
import { IoTimerOutline } from "react-icons/io5";
import { Container } from "react-bootstrap";


export default function Monete({ monete }) {
  return (
    <Container fluid className="d-flex justify-content-end align-items-center mt-3">
      <PiCoinsThin size={30} /> : {monete}
      <IoTimerOutline size={25} className="ms-4" /> : 00:00
    </Container>
  );
}
