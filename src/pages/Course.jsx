function Course() {
  return (
    <div>
      <h1>Course Details</h1>

      <table border="1" cellPadding="10" className="table">
        <thead>
          <tr>
            <th>Course Name</th>
            <th>Duration</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>React JS</td>
            <td>3 Months</td>
          </tr>

          <tr>
            <td>Java Full Stack</td>
            <td>6 Months</td>
          </tr>

          <tr>
            <td>Python</td>
            <td>4 Months</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Course;