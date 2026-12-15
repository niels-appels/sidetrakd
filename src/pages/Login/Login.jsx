import { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { loginUser } from "../../helpers/auth";
import Button from "../../components/Button/Button.jsx";
import InputField from "../../components/InputField/InputField.jsx";
import StatusMessage from "../../components/StatusMessage/StatusMessage.jsx";
import "../../styles/auth-form.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname ?? "/dashboard";

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = await loginUser(email, password);
      login(token);
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setError(
        error.response?.status === 400 || error.response?.status === 401
          ? "Wrong email or password."
          : "Could not log in. Try again later.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <h1>Login</h1>
      <form className="auth-form" onSubmit={handleSubmit}>
        <InputField
          label="Email:"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          autoComplete="email"
        />
        <InputField
          label="Password:"
          name="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          autoComplete="current-password"
        />
        <Button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Log in"}
        </Button>
        {error && <StatusMessage type="error">{error}</StatusMessage>}
      </form>
    </>
  );
}

export default Login;
