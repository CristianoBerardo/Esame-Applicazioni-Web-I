export function randomEvents({ limit, events }) {
  const randomEvents = [];
  for (let i = 0; i < limit; i++) {
    const randomIndex = Math.floor(Math.random() * events.length);
    randomEvents.push(events[randomIndex]);
  }
  return randomEvents;
}
