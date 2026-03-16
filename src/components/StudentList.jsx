import { Link } from 'react-router-dom';

export const students = [
  { id: 1, name: 'Khacey Lictao', email: 'khacey@email.com', course: 'BSCS' },
  { id: 2, name: 'Arron Laboya',   email: 'arron@email.com', course: 'BSIT' },
  { id: 3, name: 'Jiffrey Ayasib',    email: 'jiffrey@email.com', course: 'BSCpE' },
];

function StudentList() {
  return (
    <div>
      <h2>Student List</h2>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td><Link to={`/student/${s.id}`}>View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;