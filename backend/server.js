const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = { polls: [] };
let idCounter = 1;

// CREATE POLL
app.post('/polls', (req, res) => {
  const { question, options } = req.body;

  if (!question || options.length < 2) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const poll = {
    id: idCounter++,
    question,
    options: options.map(o => ({ text: o, votes: 0 })),
    createdAt: new Date()
  };

  db.polls.push(poll);
  res.json(poll);
});

// GET ALL POLLS
app.get('/polls', (req, res) => {
  res.json(db.polls);
});

// VOTE
app.post('/polls/:id/vote', (req, res) => {
  const poll = db.polls.find(p => p.id == req.params.id);
  if (!poll) return res.status(404).json({ error: "Not found" });

  const { optionIndex } = req.body;
  poll.options[optionIndex].votes++;

  res.json(poll);
});

// RESULTS
app.get('/polls/:id/results', (req, res) => {
  const poll = db.polls.find(p => p.id == req.params.id);

  const totalVotes = poll.options.reduce((sum, o) => sum + o.votes, 0);

  const results = poll.options.map(opt => ({
    text: opt.text,
    votes: opt.votes,
    percentage: totalVotes ? (opt.votes / totalVotes) * 100 : 0
  }));

  res.json({ question: poll.question, results, totalVotes });
});

// DELETE
app.delete('/polls/:id', (req, res) => {
  db.polls = db.polls.filter(p => p.id != req.params.id);
  res.json({ message: "Deleted" });
});

// START SERVER
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});


