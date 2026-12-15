import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../helpers/auth";
import Button from "../../components/Button/Button.jsx";
import InputField from "../../components/InputField/InputField.jsx";
import StatusMessage from "../../components/StatusMessage/StatusMessage.jsx";
import "../../styles/auth-form.css";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await registerUser(email, password);
      navigate("/login");
    } catch (error) {
      // Ik log geen volledige Axios-fout want deze kan een wachtwoord bevatten.
      setError(
        error.response?.status === 400
          ? "The details are invalid. Check your email and password."
          : "Could not create the account. Try again later.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <h1>Register</h1>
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
          autoComplete="new-password"
          minLength={8}
        />
        <Button type="submit" disabled={loading}>
          {loading ? "Creating account..." : "Create Account"}
        </Button>
        {error && <StatusMessage type="error">{error}</StatusMessage>}
      </form>
    </>
  );
}

export default Register;
