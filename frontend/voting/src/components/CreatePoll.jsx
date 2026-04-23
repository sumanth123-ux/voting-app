import { useState } from "react";
import "./CreatePoll.css";

export default function CreatePoll({ refresh }) {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);

  const addOption = () => {
    if (options.length < 4) {
      setOptions([...options, ""]);
    }
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = async () => {
    if (!question.trim()) {
      alert("Enter question");
      return;
    }

    if (options.some(opt => !opt.trim())) {
      alert("Fill all options");
      return;
    }

    await fetch("http://localhost:3000/polls", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        question,
        options: options.map(o => o.trim())
      })
    });

    setQuestion("");
    setOptions(["", ""]);
    refresh();
  };

  return (
    <div className="container">
      <h2 className="title">Create Poll</h2>

      <input
        className="input"
        placeholder="Enter question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      {options.map((opt, index) => (
        <input
          key={index}
          className="input"
          placeholder={`Option ${index + 1}`}
          value={opt}
          onChange={(e) => handleOptionChange(index, e.target.value)}
        />
      ))}

      <div>
        <button className="button add-btn" onClick={addOption}>
          Add Option
        </button>

        <button
          className="button create-btn"
          onClick={handleSubmit}
          disabled={!question || options.some(o => !o)}
        >
          Create Poll
        </button>
      </div>
    </div>
  );
}
