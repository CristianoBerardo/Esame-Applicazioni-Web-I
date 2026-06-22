import { useEffect, useState } from "react";
import { Container, Table } from "react-bootstrap";
import { PiCoinsThin } from "react-icons/pi";
import { getRanking } from "../api/user";
import MessageIfNoLoggedIn from "./MessageIfNoLoggedIn";

export default function Ranking({ loggedIn, nickname }) {
  const [rankingData, setRankingData] = useState([]);

  useEffect(() => {
    const fetchRankingData = async () => {
      try {
        const data = await getRanking();
        const dataWithoutNullScores = data.filter(
          (player) => player.score !== null,
        );

        setRankingData(dataWithoutNullScores);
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
          <Container fluid className="mt-4 w-50">
            <h1 className="text-center mt-5">Classifica</h1>
            <Table striped bordered hover className="mt-4">
              <thead>
                <tr>
                  <th>Posizione</th>
                  <th>Nickname</th>
                  <th>Monete</th>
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
                    <td>
                      {player.score}
                      <PiCoinsThin
                        size={20}
                        className="me-1"
                        style={{ marginLeft: "5px" }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Container>
        )}
      </Container>
    </>
  );
}
