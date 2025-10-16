import React, { useContext } from "react";
import { UserContext } from "../Context/UserContext";

export default function Login() {
  const [userName, setUserName] = React.useState("");
  const [password, setPassword] = React.useState("");

  const { setUser } = useContext(UserContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({ userName, password });
  };

  return (
    <div>
      <h2>Log In</h2>
      <input
        type='text'
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        placeholder='Username'
      />{" "}
      <input
        type='text'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder='Password'
      />{" "}
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}
