import React, { useEffect, useState } from "react";
import axios from "axios";

const VerifyOfficials = () => {

  const [officials, setOfficials] = useState([]);

  useEffect(() => {
    fetchOfficials();
  }, []);

  const fetchOfficials = async () => {
    const res = await axios.get("http://localhost:5000/api/admin/officials/pending");
    setOfficials(res.data);
  };

  const approveOfficial = async (id) => {
    await axios.put(`http://localhost:5000/api/admin/officials/approve/${id}`);
    fetchOfficials();
  };

  const rejectOfficial = async (id) => {
    await axios.delete(`http://localhost:5000/api/admin/officials/reject/${id}`);
    fetchOfficials();
  };

  return (
    <div>
      <h2>Verify Officials</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Employee ID</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {officials.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.department}</td>
              <td>{user.designation}</td>
              <td>{user.employeeId}</td>

              <td>
                <button onClick={() => approveOfficial(user._id)}>Approve</button>
                <button onClick={() => rejectOfficial(user._id)}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default VerifyOfficials;