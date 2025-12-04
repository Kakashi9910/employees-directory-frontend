export default function EmployeeTable({ employees, onEdit, onDelete }) {
  return (
    <table border="1" width="100%" cellPadding="8">
      <thead>
        <tr>
          <th>Name</th>
          <th>Dept</th>
          <th>Role</th>
          <th>Contact</th>
          <th>Age</th>
          <th>Joined</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {employees.map((e) => (
          <tr key={e.id}>
            <td>{e.name}</td>
            <td>{e.department}</td>
            <td>{e.role}</td>
            <td>{e.contact}</td>
            <td>{e.age}</td>
            <td>{e.date_of_joining?.slice(0, 10)}</td>

            <td>
              <button onClick={() => onEdit(e)}>Edit</button>
              <button onClick={() => onDelete(e.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
