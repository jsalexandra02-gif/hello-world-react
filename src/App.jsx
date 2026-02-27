function App() {
  const name = "Jade";
  const concertOutcome = "I sadly did not win the Ticketmaster War for Noah Kahan tickets";

  return (
    <div className="card">
      <h1>Hello World</h1>
      <p>My name is {name}</p>
      <p>{concertOutcome}</p>
    </div>
  );
}

export default App;