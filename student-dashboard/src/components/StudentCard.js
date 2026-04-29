function StudentCard({ name, dept, cgpa }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{dept}</p>
      <p>{cgpa}</p>
    </div>
  );
}

export default StudentCard;
