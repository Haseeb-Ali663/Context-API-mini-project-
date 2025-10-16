import React, { useContext } from "react";
import { UserContext } from "../Context/UserContext";

export default function Profile() {
  const { user } = useContext(UserContext);
  if (!user || !user.userName) return <div>Please log in</div>;

  return <div>Welcome {user.userName}</div>;
}
