import { Button, Container, Navbar } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import { Link, Outlet } from "react-router";
import logo from "../assets/logo.png";

export default function NavigationBar({ loggedIn, handleLogout, nickname }) {
  return (
    <>
      <Navbar bg="light" expand="lg">
        <Container fluid>
          <Navbar.Brand href="/">
            <img
              alt=""
              src={logo}
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{" "}
            <Navbar.Text>
              <Link to="/">Corsa Critica</Link>
            </Navbar.Text>
          </Navbar.Brand>

          <Navbar.Collapse id="basic-navbar-nav">
            <Navbar.Text>
              {loggedIn && <Link to="/classifica">Classifica</Link>}
              <Link to="/regole">Regole</Link>
            </Navbar.Text>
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
        </Container>
      </Navbar>

      <Outlet />
    </>
  );
}
