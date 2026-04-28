import { useState } from "react";

function AddStudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || score === "") return;

    addStudent(name, Number(score));
    setName("");
    setScore("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}

export default AddStudentForm;