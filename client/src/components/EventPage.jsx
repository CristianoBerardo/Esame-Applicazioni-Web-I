
import { Container, Table } from "react-bootstrap";
import MessageIfNoLoggedIn from "./MessageIfNoLoggedIn";

export default function EventPage({ loggedIn, userRoutes, isUserRoutesValid }) {
  return (
    <>  
      {!loggedIn && <MessageIfNoLoggedIn />}
      {loggedIn && (
        <>
          { userRoutes.length > 0 ? (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>Station 1</th>
                  <th>Station 2</th>
                </tr>
              </thead>
              <tbody>
                {userRoutes.map((route) => (
                  <tr key={route.rId}>
                    <td>{route.s1.name} - {route.s1.sId}</td>
                    <td>{route.s2.name} - {route.s2.sId}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <p>No routes selected.</p>
          )}

          <p>{isUserRoutesValid ? "Valid route selection!" : "Invalid route selection."}</p>
        </>
      )}
    </>
  );
}