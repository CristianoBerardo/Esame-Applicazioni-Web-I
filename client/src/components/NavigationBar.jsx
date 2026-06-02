import { Nav, Navbar } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import logo from "../assets/logo.png";

export default function NavigationBar() {
  return (
    <>
      <Navbar bg="light" expand="lg">
        <Navbar.Brand href="#home">
          <img
            alt=""
            src={logo}
            width="30"
            height="30"
            className="d-inline-block align-top"
          />{" "}
          Corsa Critica
        </Navbar.Brand>

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav.Link href="#classifica">Classifica</Nav.Link>
          <Nav.Link href="#regole">Regole</Nav.Link>
        </Navbar.Collapse>

        <Navbar.Collapse className="justify-content-end">
          <Navbar.Text>
            Ciao: <a href="#login">Mark Otto</a>
          </Navbar.Text>
          <Navbar.Brand>
            <FaUserCircle />
          </Navbar.Brand>
        </Navbar.Collapse>
      </Navbar>
    </>
  );
}
