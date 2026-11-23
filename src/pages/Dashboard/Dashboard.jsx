import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

function Dashboard() {
  const { user } = useContext(AuthContext);

  return (
    <main>
      <h1>My games backlog</h1>
      <p>Logged in as {user.email}</p>
    </main>
  );
}

export default Dashboard;