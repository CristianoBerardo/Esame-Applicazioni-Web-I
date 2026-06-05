import { useEffect, useState } from "react";
import { Container, Table } from "react-bootstrap";
import { getRanking } from "../api/user";

export default function Ranking({ loggedIn }) {
  const [rankingData, setRankingData] = useState([]);

  useEffect(() => {
    const fetchRankingData = async () => {
      try {
        const data = await getRanking();
        console.log("Fetched ranking data:", data);
        setRankingData(data);
      } catch (error) {
        console.error("Error fetching ranking data:", error);
      }
    };

    if (loggedIn) {
      fetchRankingData();
    }
  }, [loggedIn]);

  return (
    <>
      <Container fluid>
        <h1 className="text-center mt-5">Classifica</h1>
        {!loggedIn && (
          <p className="text-center">
            Effettua il login per vedere la classifica :)
          </p>
        )}
        {loggedIn && (
          <Table striped bordered hover className="mt-4">
            <thead>
              <tr>
                <th>Posizione</th>
                <th>Nickname</th>
                <th>Punteggio</th>
              </tr>
            </thead>
            <tbody>
              {rankingData.map((player, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{player.nickname}</td>
                  <td>{player.score}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Container>
    </>
  );
}
