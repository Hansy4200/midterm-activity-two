import { useParams, Link } from 'react-router-dom';
import { students } from './StudentList';

function StudentDetails() {
  const { id } = useParams();
  const student = students.find((s) => s.id === parseInt(id));

  if (!student) {
    return (
      <div>
        <p>Student not found.</p>
        <Link to="/home">Back to Home</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Student Details</h2>
      <p>ID: {student.id}</p>
      <p>Name: {student.name}</p>
      <p>Email: {student.email}</p>
      <p>Course: {student.course}</p>
      <Link to="/home">Back to Home</Link>
    </div>
  );
}

export default StudentDetails;