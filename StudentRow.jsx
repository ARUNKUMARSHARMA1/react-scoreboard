function StudentRow({ student, updateScore, deleteStudent }) {
  const status = student.score >= 40;

  return (
    <tr>
      <td>{student.name}</td>
      <td>
        <input
          type="number"
          value={student.score}
          onChange={(e) =>
            updateScore(student.id, Number(e.target.value))
          }
        />
      </td>
      <td className={status ? "pass" : "fail"}>
        {status ? "PASS" : "FAIL"}
      </td>
      <td>
        <button
          className="delete"
          onClick={() => deleteStudent(student.id)}
        >
          🗑️
        </button>
      </td>
    </tr>
  );
}

export default StudentRow;