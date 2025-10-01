import React from "react";
import CompanyRegistration from "./Components/job giver/CompanyRegistration";
import CompanyLogin from "./Components/job giver/CompanyLogin";
import CreateJob from "./Components/job giver/CreateJob";
import UserRegistration from "./Components/job seeker/UserRegistration";
import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import UserLogin from "./Components/job seeker/UserLogin";
import UserLanding from "./Components/job seeker/UserLanding";
import UserApplied from "./Components/job seeker/UserApplied";
import Home from "./Home";
import Applied from "./Components/job giver/Applied";
import CompanyLanding from "./Components/job giver/CompanyLanding";
import YourJobs from "./Components/job giver/YourJobs";
import AboutJob from "./Components/job seeker/AboutJob";
import AllJobs from "./Components/job seeker/AllJobs";
import UserProfile from "./Components/job seeker/userProfile";
import CompanyProfile from "./Components/job giver/CompanyProfile";
import UpdateUserProfile from "./Components/job seeker/UpdateUserProfile";
import UpdateJob from "./Components/job giver/UpdateJob";
import UpdateCompanyProfile from "./Components/job giver/UpdateCompanyProfile";
import { SiChatbot } from "react-icons/si";
import ChatBox from "./Components/Chat/ChatBox";
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* job giver   */}
          <Route path="/compRegistration" element={<CompanyRegistration />} />
          <Route path="/compLogin" element={<CompanyLogin />} />
          <Route path="/createJob/:id" element={<CreateJob />} />
          <Route path="/applied/:id" element={<Applied />} />
          <Route path="/compLanding" element={<CompanyLanding />} />
          <Route path="/yourJobs/:id" element={<YourJobs />} />
          <Route path="/compProfile/:id" element={<CompanyProfile />} />
          <Route path="/updateJob/:id" element={<UpdateJob />} />
          <Route path="/updateProfile/:id" element={<UpdateCompanyProfile />} />
          {/* job Seeker */}
          <Route path="/userRegistration" element={<UserRegistration />} />
          <Route path="/userLogin" element={<UserLogin />} />
          <Route path="/userLanding" element={<UserLanding />} />
          <Route path="/userApplied/:id" element={<UserApplied />} />
          <Route path="/aboutJob/:id" element={<AboutJob />} /> v
          <Route path="/allJobs" element={<AllJobs />} />
          <Route path="/profile/:id" element={<UserProfile />} />
          <Route
            path="/updateUserProfile/:id"
            element={<UpdateUserProfile />}
          />
          {/* Converstation */}
          <Route path="/chat/:id/:type" element={<ChatBox />} />
          {/* <Route /> */}
        </Routes>
        {/* <Link to={"/chat"}>
          <SiChatbot className="fixed z-[10000] bottom-[4vh] text-[5vh] right-[5vw]" />
        </Link> */}
      </BrowserRouter>
    </div>
  );
}

export default App;
