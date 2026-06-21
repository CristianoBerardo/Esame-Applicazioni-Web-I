import { Container } from "react-bootstrap";

export default function Regole() {
  return (
    <Container fluid className="mt-4 container">
      <h1>Regole del Gioco</h1>
      <p>
        Benvenuto a <strong>Ultima Corsa</strong>! Devi pianificare un percorso
        nella rete metropolitana e raggiungere la destinazione assegnata prima
        che il tempo scada, cercando di accumulare più monete possibile.
      </p>

      <h2>La Rete Metropolitana</h2>
      <p>
        La rete è composta da stazioni collegate da linee della metropolitana.
        Le <strong>stazioni di interscambio</strong> sono servite da più linee e
        sono gli unici punti dove puoi cambiare linea. La rete non cambia mai
        durante il gioco.
      </p>

      <h2>Fasi di Gioco</h2>
      <p>
        Ogni partita inizia con <strong>20 monete</strong> e si svolge in
        quattro fasi:
      </p>
      <ol>
        <li>
          <strong>Setup.</strong> Visualizzi la mappa completa della rete con
          tutte le stazioni, le linee e i relativi collegamenti. Quando sei
          pronto, avvia la partita.
        </li>
        <li>
          <strong>Pianificazione.</strong> Ricevi una stazione di partenza e una
          di arrivo assegnate casualmente, con una distanza minima di 3 tratte
          tra loro. Hai <strong>90 secondi</strong> per costruire il tuo
          percorso selezionando le tratte dall'elenco disponibile. In questa
          fase la mappa mostra solo le stazioni, senza i nomi delle linee. Ogni
          tratta può essere selezionata una sola volta. Devi inviare il percorso
          prima della scadenza; se il tempo finisce, viene inviato
          automaticamente il percorso costruito fino a quel momento.
        </li>
        <li>
          <strong>Esecuzione.</strong> Il percorso viene validato. Se è valido,
          per ogni tratta percorsa viene estratto un evento casuale che aggiunge
          o sottrae monete al tuo totale. Le tappe vengono mostrate una alla
          volta con l'evento occorso e il saldo aggiornato.
        </li>
        <li>
          <strong>Risultato.</strong> Viene mostrato il tuo punteggio finale,
          ovvero le monete rimaste a fine partita. Puoi scegliere se iniziare
          una nuova partita.
        </li>
      </ol>

      <h2>Percorso Valido</h2>
      <p>Un percorso è valido se:</p>
      <ul>
        <li>inizia dalla stazione di partenza assegnata;</li>
        <li>termina alla stazione di arrivo assegnata;</li>
        <li>ogni tratta è percorribile su una delle linee della rete;</li>
        <li>i cambi di linea avvengono solo nelle stazioni di interscambio;</li>
        <li>ogni tratta è stata selezionata al massimo una volta.</li>
      </ul>
      <p>
        Se il percorso è <strong>non valido o incompleto</strong>, la fase di
        esecuzione viene saltata e perdi tutte le 20 monete (punteggio finale:
        0).
      </p>

      <h2>Punteggio</h2>
      <p>
        Il punteggio finale corrisponde alle monete rimaste a fine partita. Se
        il saldo fosse negativo, viene registrato e mostrato come{" "}
        <strong>0</strong>. Nella classifica generale viene conservato il
        miglior risultato ottenuto tra tutte le partite giocate.
      </p>

      <h2>Accesso</h2>
      <p>
        Gli <strong>utenti anonimi</strong> possono leggere solo queste
        istruzioni. Gli <strong>utenti registrati</strong> hanno accesso alla
        mappa della rete, possono giocare partite illimitate e visualizzare la
        classifica generale.
      </p>

      <p>Buona fortuna e buon viaggio!</p>
    </Container>
  );
}
