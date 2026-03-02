import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import { fetchUsers } from "../services/api";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";


const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f1f5f9"
      }}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div style={{ flex: 1 }}>
        <Navbar />

        <div style={{ padding: "20px" }}>
          <h2 style={{ marginBottom: "20px" }}>
            Welcome to Dashboard
          </h2>

      {/* Dashboard Cards */}
        <div
        style={{
            display: "flex",
            gap: "20px",
            marginBottom: "30px"
        }}
        >
        <div
            style={{
            background: "#1e293b",
            color: "white",
            padding: "20px",
            borderRadius: "8px",
            width: "200px"
            }}
        >
            <h4>Total Users</h4>
            <p style={{ fontSize: "24px" }}>
            {loading ? "..." : users.length}
            </p>
        </div>
        </div>

        {/* Chart Section */}
        <div
        style={{
            width: "100%",
            height: 300,
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            marginBottom: "30px"
        }}
        >
        <h4>User Age Chart</h4>

        {!loading && users.length > 0 && (
        <ResponsiveContainer width="100%" height="80%">
            <BarChart data={users.slice(0, 5)}>
            <XAxis dataKey="firstName" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="age" fill="#3b82f6" />
            </BarChart>
        </ResponsiveContainer>
        )}

        </div>


          {/* User Table */}
          <h3 style={{ marginBottom: "10px" }}>User List</h3>

          {loading ? (
            <p>{loading ? "Loading users..." : "No users found."}</p>

          ) : (
            <table
              style={{
                width: "100%",
                background: "white",
                borderCollapse: "collapse",
                borderRadius: "8px",
                overflow: "hidden",
                boxShadow: "0 4px 8px rgba(0,0,0,0.05)"
              }}
            >
              <thead>
                <tr style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <th style={{ padding: "12px", textAlign: "left" }}>
                    Name
                  </th>
                  <th style={{ padding: "12px", textAlign: "left" }}>
                    Email
                  </th>
                  <th style={{ padding: "12px", textAlign: "left" }}>
                    Age
                  </th>
                </tr>
              </thead>

              <tbody>
                {users.slice(0, 5).map((user) => (
                  <tr key={user.id}>
                    <td style={{ padding: "12px" }}>
                      {user.firstName}
                    </td>
                    <td style={{ padding: "12px" }}>
                      {user.email}
                    </td>
                    <td style={{ padding: "12px" }}>
                      {user.age}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;



