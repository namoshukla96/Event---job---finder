import React, { useContext } from "react";
import { Context } from "../../Context";

function userProfile() {
    const {user} = useContext(Context)
  return <div>
    <h1>{user.}</h1>
  </div>;
}

export default userProfile;
