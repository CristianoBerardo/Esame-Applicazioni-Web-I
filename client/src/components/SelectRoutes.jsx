import { Button, Container, Table } from "react-bootstrap";
import { FaArrowsLeftRight, FaMinus } from "react-icons/fa6";
import { IoMdAdd } from "react-icons/io";
import { DEBUG_MODE } from "../config/debug_mode";

export default function SelectRoutes({
  routeData,
  userRoutes,
  handleRouteSelection,
  handleRouteDeselection,
}) {
  return (
    <>
      <h2 className="text-center mt-5 mb-3">Selezione rotte</h2>
      <div style={{ maxHeight: "550px", overflowY: "auto" }}>
        <Container className="d-flex justify-content-end">
          <Table hover className="mt-4">
            <thead>
              <tr>
                <th>Stazione 1</th>
                <th></th>
                <th>Stazione 2</th>
                <th>Aggiungi rotta</th>
              </tr>
            </thead>
            <tbody>
              {routeData.map((route) => {
                // verifico se questa rotta è già presente nell'array dell'utente
                const isSelected = userRoutes.some((r) => r.rId === route.rId);

                return (
                  <tr
                    key={route.rId}
                    className={isSelected ? "table-secondary text-muted" : ""}
                  >
                    <td>
                      {route.s1.name}
                      {DEBUG_MODE && <strong> {route.s1.sId}</strong>}
                    </td>
                    <td>
                      <FaArrowsLeftRight />
                    </td>
                    <td>
                      {route.s2.name}
                      {DEBUG_MODE && <strong> {route.s2.sId}</strong>}
                    </td>
                    <td>
                      <Container className="d-flex justify-content-center">
                        <Button
                          variant="link"
                          disabled={isSelected}
                          onClick={() => handleRouteSelection(route)}
                        >
                          <IoMdAdd size={30} />
                        </Button>

                        <Button
                          variant="link"
                          disabled={!isSelected}
                          onClick={() => handleRouteDeselection(route)}
                        >
                          <FaMinus size={30} className="ms-3" />
                        </Button>
                      </Container>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </Container>
      </div>
    </>
  );
}
