import React from "react";
import CompanyRegistration from "./Components/job giver/CompanyRegistration";
import CompanyLogin from "./Components/job giver/CompanyLogin";
import CreateJob from "./Components/job giver/CreateJob";

function App() {
  return (
    <div>
      {/* job giver   */}
      <CompanyRegistration />
      <CompanyLogin />
      <CreateJob />
    </div>
  );
}

export default App;
