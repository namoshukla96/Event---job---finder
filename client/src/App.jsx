import React from "react";
import CompanyRegistration from "./Components/job giver/CompanyRegistration";
import CompanyLogin from "./Components/job giver/CompanyLogin";
import CreateJob from "./Components/job giver/CreateJob";
import UserRegistration from "./Components/job seeker/UserRegistration";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import UserLogin from "./Components/job seeker/UserLogin";
import UserLanding from "./Components/job seeker/UserLanding";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          {/* job giver   */}
          <Route path="/compRegistration" element={<CompanyRegistration />} />
          <Route path="/compLogin" element={<CompanyLogin />} />
          <Route path="/createJob" element={<CreateJob />} />

          {/* job Seeker */}
          <Route path="/userRegistration" element={<UserRegistration />} />
          <Route path="/userLogin" element={<UserLogin />} />
          <Route path="/userLanding" element={<UserLanding />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
