import { useEffect, useState } from "react";
import { Container, Table } from "react-bootstrap";
import { getRanking } from "../api/user";
import MessageIfNoLoggedIn from "./MessageIfNoLoggedIn";

export default function Ranking({ loggedIn, nickname }) {
  const [rankingData, setRankingData] = useState([]);

  useEffect(() => {
    const fetchRankingData = async () => {
      try {
        const data = await getRanking();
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
        {!loggedIn && (
          <MessageIfNoLoggedIn messaggio="Effettua il Sign In per vedere la classifica :)" />
        )}
        {loggedIn && (
          <>
            <h1 className="text-center mt-5">Classifica</h1>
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
                    {player.nickname == nickname ? (
                      <td>{<strong>{player.nickname}</strong>} (Tu) </td>
                    ) : (
                      <td>{player.nickname}</td>
                    )}
                    <td>{player.score}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </>
        )}
      </Container>
    </>
  );
}
