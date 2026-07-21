function Student() {
  return (
    <div>
      <h1>Student Details</h1>

      <table border="1" cellPadding="10" className="table">
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Name</th>
            <th>Course</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>101</td>
            <td>Rahul</td>
            <td>React</td>
          </tr>

          <tr>
            <td>102</td>
            <td>Priya</td>
            <td>Java</td>
          </tr>

          <tr>
            <td>103</td>
            <td>Amit</td>
            <td>Python</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Student;
