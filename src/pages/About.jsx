import React from "react";
import BlogList from "../components/BlogList";
import useFetch from "../components/useFetch";

function About() {
  const {
    data: users,
    loading,
    error,
  } = useFetch("http://jsonplaceholder.typicode.com/users");

  return (
    <div>
      {loading && <div>Loading Blogs...</div>}
      {error && <div>{error}</div>}
      {users && (
        <div className="container">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Id No</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email address</th>
                <th>City</th>
                <th>Phone No</th>
                <th>Company</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.address.city}</td>
                  <td>{user.phone}</td>
                  <td>{user.company.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
export default About;
