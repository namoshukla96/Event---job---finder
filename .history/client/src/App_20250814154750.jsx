import React from "react";
import CompanyRegistration from "./Components/job giver/CompanyRegistration";
import CompanyLogin from "./Components/job giver/CompanyLogin";
import CreateJob from "./Components/job giver/CreateJob";
import UserRegistration from "./Components/job seeker/UserRegistration";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          {/* job giver   */}
          <Route path="/compRegistration" element={<CompanyRegistration />} />
          <Route path="/compRegistration" element={<CompanyLogin />} />
          <Route path="/compRegistration" element={<CreateJob />} />

          {/* job Seeker */}
          <Route path="/compRegistration" element={<UserRegistration />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
