import { Container, Navbar } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import { Link, Outlet } from "react-router";
import logo from "../assets/logo.png";

export default function NavigationBar({ loggedIn, handleLogout, nickname }) {
  return (
    <>
      <Navbar bg="light" expand="lg">
        <Container fluid>
          <Navbar.Brand as={Link} to="/">
            <img
              alt=""
              src={logo}
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{" "}
            <Navbar.Text>Corsa Critica</Navbar.Text>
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

                <Link variant="link" to="/" onClick={handleLogout}>
                  Logout
                </Link>
              </>
            )}
            {!loggedIn && (
              <Navbar.Text>
                <Link variant="link" to="/login">
                  Login
                </Link>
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
