import React, { useContext } from "react";
import { Context } from "../../Context";

function userProfile() {
    const {user} = useContext(Context)
  return <div>
    <h1>{user.username}</h1>
    <h1>{user.email}</h1>
    <h1>{user.phone}</h1>
    <h1>{user.skills}</h1>
    <h1>{user.about }</h1>
  </div>;
}
,,,,,avatar:avatarUrl,resume:pdfUrl
export default userProfile;
