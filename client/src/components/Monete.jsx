import { PiCoinsThin } from "react-icons/pi";

export default function Monete({ monete }) {
  return (
    <div className="d-flex align-items-center">
      <PiCoinsThin size={30} className="me-1" /> : {monete}
    </div>
  );
}
