import { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [login, setLogin] = useState({
    username: "",
    password: "",
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    source: "Website",
    status: "New",
    notes: "",
  });

  const [leads, setLeads] = useState([]);

  const handleLogin = () => {
    if (
      login.username === "admin" &&
      login.password === "admin123"
    ) {
      setIsLoggedIn(true);
    } else {
      alert("Invalid Username or Password");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setLeads([...leads, form]);

    setForm({
      name: "",
      email: "",
      source: "Website",
      status: "New",
      notes: "",
    });
  };

  const deleteLead = (index) => {
    setLeads(
      leads.filter((_, i) => i !== index)
    );
  };

  if (!isLoggedIn) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background:
            "linear-gradient(135deg,#0f172a,#1e293b)",
        }}
      >
        <div
          style={{
            background: "grey",
            padding: "40px",
            width: "400px",
            borderRadius: "15px",
            textAlign: "center",
          }}
        >
          <h1>🚀 Smart CRM </h1>

          <input
            type="text"
            placeholder="Username"
            value={login.username}
            onChange={(e) =>
              setLogin({
                ...login,
                username: e.target.value,
              })
            }
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Password"
            value={login.password}
            onChange={(e) =>
              setLogin({
                ...login,
                password: e.target.value,
              })
            }
            style={inputStyle}
          />

          <button
            onClick={handleLogin}
            style={loginButton}
          >
            Login
          </button>

          <p
  style={{
    color: "white",
    marginTop: "15px",
  }}
>
  Username: admin
  <br />
  Password: admin123
</p>
        </div>
      </div>
    );
  }

  const contacted = leads.filter(
    (lead) => lead.status === "Contacted"
  ).length;

  const converted = leads.filter(
    (lead) => lead.status === "Converted"
  ).length;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "30px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>🚀 Smart CRM Dashboard</h1>

        <button
          onClick={() => setIsLoggedIn(false)}
          style={logoutButton}
        >
          Logout
        </button>
      </div>

      <div
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "15px",
          marginTop: "20px",
        }}
      >
        <h2>👋 Welcome Admin</h2>
        <p>
          Manage leads and track business growth.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "25px",
          flexWrap: "wrap",
        }}
      >
        <div style={cardStyle}>
          <h2>{leads.length}</h2>
          <p>Total Leads</p>
        </div>

        <div style={cardStyle}>
          <h2>{contacted}</h2>
          <p>Contacted</p>
        </div>

        <div style={cardStyle}>
          <h2>{converted}</h2>
          <p>Converted</p>
        </div>
      </div>

      <div
        style={{
          background: "#1e293b",
          padding: "25px",
          borderRadius: "15px",
          marginTop: "30px",
        }}
      >
        <h2>Add New Lead</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Client Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Client Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            style={inputStyle}
          />

          <select
            value={form.source}
            onChange={(e) =>
              setForm({
                ...form,
                source: e.target.value,
              })
            }
            style={inputStyle}
          >
            <option>Website</option>
            <option>Instagram</option>
            <option>Facebook</option>
            <option>Google Ads</option>
            <option>LinkedIn</option>
            <option>Referral</option>
          </select>

          <select
            value={form.status}
            onChange={(e) =>
              setForm({
                ...form,
                status: e.target.value,
              })
            }
            style={inputStyle}
          >
            <option>New</option>
            <option>Contacted</option>
            <option>Converted</option>
          </select>

          <textarea
            placeholder="Follow-up Notes"
            value={form.notes}
            onChange={(e) =>
              setForm({
                ...form,
                notes: e.target.value,
              })
            }
            style={{
              ...inputStyle,
              height: "100px",
            }}
          />

          <button
            type="submit"
            style={saveButton}
          >
            Save Lead
          </button>
        </form>
      </div>

      <h2 style={{ marginTop: "30px" }}>
        Lead Records
      </h2>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          background: "white",
          color: "black",
        }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Source</th>
            <th>Status</th>
            <th>Notes</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead, index) => (
            <tr key={index}>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td>{lead.source}</td>
              <td>{lead.status}</td>
              <td>{lead.notes}</td>

              <td>
                <button
                  onClick={() =>
                    deleteLead(index)
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const cardStyle = {
  background: "#1e293b",
  padding: "30px",
  borderRadius: "15px",
  minWidth: "220px",
  textAlign: "center",
};

const saveButton = {
  width: "100%",
  padding: "12px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const loginButton = {
  width: "100%",
  padding: "12px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const logoutButton = {
  padding: "10px 20px",
  background: "#ef4444",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default App;