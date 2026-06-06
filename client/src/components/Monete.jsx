import { PiCoinsThin } from "react-icons/pi";

export default function Monete({ monete }) {
  return (
    <div>
        <PiCoinsThin size={30} /> : {monete}
    </div>
  );
}
