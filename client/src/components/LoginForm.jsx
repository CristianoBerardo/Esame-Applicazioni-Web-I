import { useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { PATHS } from "../config/path";

export default function LoginForm({ handleLogin, loginError }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  

  const handleSubmit = async (e) => {
    e.preventDefault();

    const credentials = {
      username,
      password,
    };

    await handleLogin(credentials);
  };

  return (
    <Container fluid>
      <Row className="justify-content-center">
        <Col md={6}>
          <h3 style={{ textAlign: "center", marginTop: "30px" }}>
            Inserisci le tue credenziali
          </h3>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="username" className="mb-3 mt-4">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="username"
                required
                value={username}
                onChange={(ev) => setUsername(ev.target.value)}
              />
            </Form.Group>
            <Form.Group controlId="password" className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                required
                value={password}
                onChange={(ev) => setPassword(ev.target.value)}
              />
            </Form.Group>
            {loginError == true && (
              <p style={{ color: "red", textAlign: "center" }}>
                Credenziali non valide. Riprova.
              </p>
            )}

            <Container fluid className="text-center">
              <Button
                type="button"
                className="mx-2 my-2"
                variant="outline-danger"
                href={PATHS.home}
              >
                Cancel
              </Button>
              <Button type="submit" variant="outline-primary">
                Login
              </Button>
            </Container>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}
