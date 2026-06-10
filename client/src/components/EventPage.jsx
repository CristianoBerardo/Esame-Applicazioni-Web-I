import { useEffect, useState } from "react";
import { Container, Table } from "react-bootstrap";
import MessageIfNoLoggedIn from "./MessageIfNoLoggedIn";

export default function EventPage({ loggedIn, userRoutes, isUserRoutesValid, eventi }) {
  const [visualizeRoute, setVisualizeRoute] = useState([]);

  useEffect(() => {
    let currentIndex = 0;
    const timerId = setInterval(() => {
      if (currentIndex < userRoutes.length) {
        const elementToAdd = userRoutes[currentIndex];

        setVisualizeRoute((prev) => [...prev, elementToAdd]);

        currentIndex++;
      } else {
        clearInterval(timerId);
      }
    }, 1000);

    return () => clearInterval(timerId);
  }, [userRoutes]);

  return (
    <>
      {!loggedIn && <MessageIfNoLoggedIn />}
      {loggedIn && (
        <>
          <Container>
            {isUserRoutesValid ? (
              <Container>
                <Table striped bordered hover>
                  <thead>
                    <tr>
                      <th>Station 1</th>
                      <th>Station 2</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visualizeRoute.map((route) => (
                      <tr key={route.rId}>
                        <td>
                          {route.s1.name} - {route.s1.sId}
                        </td>
                        <td>
                          {route.s2.name} - {route.s2.sId}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Container>
            ) : (
              "Peccato hai sbagliato, non hai vinto"
            )}
          </Container>
          eventi:
          <ul>
            {eventi.map((event) => (
              <li key={event.eId}>{event.description}</li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
