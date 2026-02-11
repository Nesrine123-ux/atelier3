import { useState } from "react";
import Swal from 'sweetalert2';
import { useNavigate } from "react-router";

function Login({ onLogin, redirectPath }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === "user" && password === "password") {
      Swal.fire({ icon: "success", text: "Connection made successfully" });
      onLogin();
      navigate(redirectPath || "/services");
    } else {
      Swal.fire({ icon: "error", title: "Connection Error", text: "Wrong credentials!" });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="login">Login</label>
        <input className="form-control" type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input className="form-control" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <button type="submit" className="btn btn-primary">Submit</button>
    </form>
  );
}

export default Login;