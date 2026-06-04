import { Button, Nav, Navbar } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import { Outlet } from "react-router";
import logo from "../assets/logo.png";

export default function NavigationBar({ loggedIn, handleLogout, nickname }) {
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
          {loggedIn && (
            <>
              <Navbar.Text>{nickname}</Navbar.Text>

              <Button variant="link" href="/" onClick={handleLogout}>
                Logout
              </Button>
            </>
          )}
          {!loggedIn && (
            <Navbar.Text>
              <Button variant="link" href="/login">
                Login
              </Button>
            </Navbar.Text>
          )}
          <Navbar.Brand>
            <FaUserCircle />
          </Navbar.Brand>
        </Navbar.Collapse>
      </Navbar>
      
      <Outlet />
    </>
  );
}
