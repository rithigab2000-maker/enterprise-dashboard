import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { login } = useContext(AuthContext);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Login Page</h2>
      <button onClick={() => login("admin")}>Login as Admin</button>
      <button onClick={() => login("user")}>Login as User</button>
    </div>
  );
};

export default Login;
