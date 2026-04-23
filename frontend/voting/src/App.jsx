import { useEffect, useState } from "react";
import CreatePoll from "./components/CreatePoll";
import PollList from "./components/PollList";
import "./App.css";

function App() {
  const [polls, setPolls] = useState([]);

  const loadPolls = async () => {
    const res = await fetch("http://localhost:3000/polls");
    const data = await res.json();
    setPolls(data);
  };

  useEffect(() => {
    loadPolls();
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>Voting App</h1>
        <p>Create polls, vote, and see live results</p>
      </header>

      <main className="main">
        <section className="card">
          <CreatePoll refresh={loadPolls} />
        </section>

        <section className="card">
          <PollList polls={polls} refresh={loadPolls} />
        </section>
      </main>
    </div>
  );
}

export default App;
