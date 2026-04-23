import { useState } from "react";
import "./PollCard.css";

export default function PollCard({ poll, refresh }) {
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState(null);

  const vote = async (index) => {
    if (localStorage.getItem(`voted_${poll.id}`)) {
      alert("You already voted!");
      return;
    }

    await fetch(`http://localhost:3000/polls/${poll.id}/vote`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ optionIndex: index })
    });

    localStorage.setItem(`voted_${poll.id}`, true);

    const res = await fetch(`http://localhost:3000/polls/${poll.id}/results`);
    const data = await res.json();

    setResults(data);
    setShowResults(true);
    refresh();
  };

  const deletePoll = async () => {
    await fetch(`http://localhost:3000/polls/${poll.id}`, {
      method: "DELETE"
    });
    refresh();
  };

  return (
    <div className="card">
      <h3 className="question">{poll.question}</h3>

      {!showResults ? (
        poll.options.map((opt, i) => (
          <button
            key={i}
            className="vote-btn"
            onClick={() => vote(i)}
          >
            {opt.text}
          </button>
        ))
      ) : (
        results.results.map((r, i) => (
          <div key={i} className="result-item">
            <p>{r.text} ({r.votes})</p>

            <div className="bar-bg">
              <div
                className="bar-fill"
                style={{ width: `${r.percentage}%` }}
              >
                {r.percentage.toFixed(1)}%
              </div>
            </div>
          </div>
        ))
      )}

      <button className="delete-btn" onClick={deletePoll}>
        Delete Poll
      </button>

      {results && <p>Total Votes: {results.totalVotes}</p>}
      {showResults && <p className="success">You voted successfully!</p>}
    </div>
  );
}
