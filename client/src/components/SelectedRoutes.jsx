import { Button, Container, Row } from "react-bootstrap";
import { FaArrowsLeftRight } from "react-icons/fa6";
import { Link } from "react-router";
import { PATHS } from "../config/path";

export default function SelectedRoutes({
  userRoutes,
  validateUserRoutes,
  fetchEvents,
  setTimeOver,
  removeAllUserRoutes,
}) {
  return (
    <>
      <h2 className="text-center mt-5 mb-5">Rotte selezionate</h2>
      <Row>
        <div style={{ maxHeight: "450px", overflowY: "auto" }}>
          <Container className="d-flex flex-column align-items-center">
            {userRoutes.map((route) => (
              <span key={route.rId} className="ms-2">
                {route.s1.name} <FaArrowsLeftRight /> {route.s2.name} <br />
              </span>
            ))}

            {userRoutes.length === 0 && (
              <p className="text-muted">Nessuna rotta selezionata.</p>
            )}
          </Container>
        </div>
      </Row>
      <Row className="mt-auto">
        <Container className="d-flex justify-content-center mt-4">
          <Button
            type="reset"
            variant="outline-danger"
            className="mt-3"
            onClick={() => {
              // setUserRoutes([]);
              removeAllUserRoutes();
            }}
            style={{marginRight: "1rem"}}
          >
            Cancella
          </Button>
          <Button
            as={Link}
            to={PATHS.eventi}
            type="submit"
            variant="outline-primary"
            className="mt-3 me-3"
            onClick={() => {
              validateUserRoutes();
              fetchEvents(userRoutes.length); // Fetch events based on selected routes
              setTimeOver();
            }}
          >
            Invia
          </Button>
        </Container>
      </Row>
    </>
  );
}
