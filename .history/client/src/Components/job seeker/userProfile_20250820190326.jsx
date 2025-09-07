import React, { useContext } from "react";
import { Context } from "../../Context";

function userProfile() {
  const { user } = useContext(Context);
  return (
    <div>
      <img src={user.avatarUrl} alt="" />
      <h1>{user.username}</h1>
      <h1>{user.email}</h1>
      <h1>{user.phone}</h1>
      <h1>{user.skills.map((skill) => skill)}</h1>
      <h1>{user.about}</h1>
      <div>{user.pdfUrl}</div>
    </div>
  );
}

export default userProfile;
