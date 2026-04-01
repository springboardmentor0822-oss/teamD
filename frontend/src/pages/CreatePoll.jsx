import React,{useState} from "react"
import {useNavigate} from "react-router-dom"
import "../styles/poll.css"

function CreatePoll(){

const navigate = useNavigate()

const [question,setQuestion] = useState("")
const [description,setDescription] = useState("")
const [options,setOptions] = useState(["",""])
const [location,setLocation] = useState("")
const [closesOn,setClosesOn] = useState("")

/* option change */

const handleOptionChange = (index,value)=>{

const newOptions=[...options]
newOptions[index]=value
setOptions(newOptions)

}

/* add new option */

const addOption = ()=>{
if(options.length<10){
setOptions([...options,""])
}
}

/* submit poll */

const handleSubmit = async (e) => {
  e.preventDefault();

  const pollData = {
    question,
    description,
    options,
    location,
    closesOn,
    createdBy: "citizen",
    createdAt: new Date().toISOString(),
  };

  try {
    const res = await fetch("http://localhost:5000/api/polls", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(pollData),
    });

    const data = await res.json();

    if (res.ok) {
      alert("✅ Poll created successfully!");
      navigate("/dashboard/polls");
    } else {
      alert("❌ Failed to create poll: " + data.message);
    }
  } catch (error) {
    console.error(error);
    alert("❌ Server error");
  }
};

return (
  <div className="create-poll-container">

    <h2 className="create-poll-title">Create Poll</h2>

    <form className="create-poll-form" onSubmit={handleSubmit}>

      {/* Question */}
      <div className="full-width">
        <label>Poll Question</label>
        <input
          value={question}
          onChange={e => setQuestion(e.target.value)}
          placeholder="What do you want to ask the community?"
          required
        />
      </div>

      {/* Description */}
      <div className="full-width">
        <label>Description</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Provide more context about the poll..."
        />
      </div>

      {/* Options */}
      <div className="full-width">
        <label>Poll Options</label>

        <div className="options-row">
          {options.map((o, i) => (
            <input
              key={i}
              value={o}
              placeholder={`Option ${i + 1}`}
              onChange={e => handleOptionChange(i, e.target.value)}
              required
            />
          ))}

          <button
            type="button"
            className="add-option-btn"
            onClick={addOption}
          >
            + Add
          </button>
        </div>
      </div>

      {/* Location */}
      <div>
        <label>Target Location</label>
        <input
          value={location}
          onChange={e => setLocation(e.target.value)}
          placeholder="City or Area"
          required
        />
      </div>

      {/* Closing Date */}
      <div>
        <label>Poll Closing Date</label>
        <input
          type="date"
          value={closesOn}
          onChange={e => setClosesOn(e.target.value)}
          required
        />
      </div>

    </form>

    {/* Buttons */}
    <div className="create-actions">
      <button
        type="button"
        className="cancel-btn"
        onClick={() => navigate("/dashboard/polls")}
      >
        Cancel
      </button>

      <button
        type="submit"
        className="create-btn"
        onClick={handleSubmit}
      >
        Create Poll
      </button>
    </div>

  </div>
);

}

export default CreatePoll