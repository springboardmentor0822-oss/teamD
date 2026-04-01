import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/poll.css";

function VotePoll() {

  const { id } = useParams();
  const navigate = useNavigate(); // ✅ FIXED

  const [poll, setPoll] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);

  /* ================= FETCH POLL ================= */
  useEffect(() => {
    fetch(`http://localhost:5000/api/polls/${id}`)
      .then(res => res.json())
      .then(data => {
        setPoll(data);
      })
      .catch(err => console.log(err));
  }, [id]);

  /* ================= SUBMIT VOTE ================= */
  const submitVote = async () => {

    if (selectedOption === null) {
      alert("Please select an option");
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/polls/${id}/vote`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: "demoUser",
          optionIndex: selectedOption
        })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Voting failed");
        return;
      }

      alert("✅ Vote submitted successfully");

      // 🔥 Redirect to result page
      navigate(`/poll-results/${id}`);

    } catch (error) {
      console.log(error);
      alert("Server error");
    }
  };

  /* ================= LOADING ================= */
  if (!poll || !poll.options) {
    return <h2 style={{ textAlign: "center" }}>Loading poll...</h2>;
  }

  /* ================= UI ================= */
  return (
    <div className="vote-container">

      <h2>{poll.question}</h2>

      {poll.options.map((opt, index) => (
        <div
          key={index}
          className={`vote-option ${selectedOption === index ? "selected" : ""}`}
          onClick={() => setSelectedOption(index)}
        >
          <label>
            <input
              type="radio"
              name="option"
              checked={selectedOption === index}
              onChange={() => setSelectedOption(index)}
            />
            {opt.text}
          </label>
        </div>
      ))}

      <button
        className="btn-primary vote-submit"
        onClick={submitVote}
      >
        Submit Vote
      </button>

    </div>
  );
}

export default VotePoll;