import { Container, Navbar } from "react-bootstrap";
import { Link, Outlet } from "react-router";
import logo from "../assets/logo.png";
import { PATHS } from "../config/path";

export default function NavigationBar({ loggedIn, handleLogout, nickname }) {
  return (
    <>
      <Navbar bg="light" expand="lg">
        <Container fluid>
          <Navbar.Brand as={Link} to={PATHS.home}>
            <img
              alt=""
              src={logo}
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{" "}
            <Navbar.Text>Corsa Critica: Vienna</Navbar.Text>
          </Navbar.Brand>

          <Navbar.Collapse id="basic-navbar-nav">
            <Navbar.Text>
              <Link to={PATHS.regole}>Regole</Link>
              {loggedIn && (
                <Link to={PATHS.classifica} style={{ paddingLeft: "1rem" }}>
                  Classifica
                </Link>
              )}{" "}
            </Navbar.Text>
          </Navbar.Collapse>

          <Navbar.Collapse className="justify-content-end">
            {loggedIn && (
              <>
                <Navbar.Text>
                  {nickname}{" "}
                  <Link
                    variant="link"
                    to={PATHS.home}
                    onClick={handleLogout}
                    style={{ paddingLeft: "1rem" }}
                  >
                    Sign Out
                  </Link>
                </Navbar.Text>
              </>
            )}
            {!loggedIn && (
              <Navbar.Text>
                <Link variant="link" to={PATHS.login}>
                  Sign In
                </Link>
              </Navbar.Text>
            )}
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Outlet />
    </>
  );
}
