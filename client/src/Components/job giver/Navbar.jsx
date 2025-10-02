import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Context } from "../../Context";
import { motion } from "framer-motion";
import {
  User,
  Briefcase,
  PlusCircle,
  FileText,
  LogOut,
  Building,
} from "lucide-react";

const Navbar = () => {
  const { company, Companylogout } = useContext(Context);
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  // Check if a link is active
  const isActive = (path) => {
    return location.pathname === path;
  };
  const logout = async () => {
    await Companylogout();
    await navigate("/compLogin");
  };

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-[#e0e5ec] shadow-[6px_6px_12px_#c3c7ce,-6px_-6px_12px_#ffffff] 
                 px-6 py-4 flex justify-between items-center rounded-b-2xl"
    >
      {/* Logo / Brand */}
      <Link
        to="/compLanding"
        className="text-xl font-bold tracking-wide flex items-center group"
      >
        <span className="bg-gradient-to-r from-[#6c63ff] to-[#00bfa6] bg-clip-text text-transparent">
          TalentHub
        </span>
        <span
          className="ml-2 text-xs px-2 py-1 rounded-full
                      bg-[#e0e5ec] text-[#6c63ff] font-medium
                      shadow-[3px_3px_6px_#c3c7ce,-3px_-3px_6px_#ffffff]"
        >
          Company
        </span>
      </Link>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden flex flex-col justify-center items-center w-10 h-10 focus:outline-none"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <span
          className={`bg-[#333] block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
            isMenuOpen ? "rotate-45 translate-y-1" : "-translate-y-0.5"
          }`}
        ></span>
        <span
          className={`bg-[#333] block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-1.5 ${
            isMenuOpen ? "opacity-0" : "opacity-100"
          }`}
        ></span>
        <span
          className={`bg-[#333] block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
            isMenuOpen ? "-rotate-45 -translate-y-1" : "translate-y-0.5"
          }`}
        ></span>
      </button>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-4 text-sm font-medium items-center">
        <NavLink
          to={`/compProfile/${company?._id}`}
          icon={<User className="w-4 h-4" />}
          isActive={isActive(`/compProfile/${company?._id}`)}
        >
          Profile
        </NavLink>

        <NavLink
          to={`/yourJobs/${company?._id}`}
          icon={<Briefcase className="w-4 h-4" />}
          isActive={isActive(`/yourJobs/${company?._id}`)}
        >
          Your Jobs
        </NavLink>

        <NavLink
          to={`/createJob/${company?._id}`}
          icon={<PlusCircle className="w-4 h-4" />}
          isActive={isActive(`/createJob/${company?._id}`)}
        >
          Create Job
        </NavLink>

        <NavLink
          to={`/applied/${company?._id}`}
          icon={<FileText className="w-4 h-4" />}
          isActive={isActive(`/applied/${company?._id}`)}
        >
          Applications
        </NavLink>

        <button
          // to="/logout"
          // icon={<LogOut className="w-4 h-4" />}
          // isActive={isActive("/logout")}
          // isLogout={true}
          className="relative px-4 py-2 rounded-xl text-[#333] font-medium
               bg-[#e0e5ec] shadow-[4px_4px_8px_#c3c7ce,-4px_-4px_8px_#ffffff]
               hover:shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] 
               transition duration-300 hover:text-[#6c63ff]"
          onClick={() => logout()}
        >
          Logout
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-[#e0e5ec] 
                   shadow-[8px_8px_16px_#c3c7ce] z-50 transition-all duration-300 ease-in-out ${
                     isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
                   }`}
      >
        <div className="flex flex-col py-4 px-6 space-y-3">
          <MobileNavLink
            to={`/compProfile/${company?._id}`}
            icon={<User className="w-4 h-4" />}
            isActive={isActive(`/compProfile/${company?._id}`)}
            onClick={() => setIsMenuOpen(false)}
          >
            Profile
          </MobileNavLink>

          <MobileNavLink
            to={`/yourJobs/${company?._id}`}
            icon={<Briefcase className="w-4 h-4" />}
            isActive={isActive(`/yourJobs/${company?._id}`)}
            onClick={() => setIsMenuOpen(false)}
          >
            Your Jobs
          </MobileNavLink>

          <MobileNavLink
            to={`/createJob/${company?._id}`}
            icon={<PlusCircle className="w-4 h-4" />}
            isActive={isActive(`/createJob/${company?._id}`)}
            onClick={() => setIsMenuOpen(false)}
          >
            Create Job
          </MobileNavLink>

          <MobileNavLink
            to={`/applied/${company?._id}`}
            icon={<FileText className="w-4 h-4" />}
            isActive={isActive(`/applied/${company?._id}`)}
            onClick={() => setIsMenuOpen(false)}
          >
            Applications
          </MobileNavLink>

          <button
            // icon={<LogOut className="w-4 h-4" />}
            // isActive={isActive("/logout")}
            // isLogout={true}
            className="relative px-4 py-2 rounded-xl text-[#333] font-medium
               bg-[#e0e5ec] shadow-[4px_4px_8px_#c3c7ce,-4px_-4px_8px_#ffffff]
               hover:shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] 
               transition duration-300 hover:text-[#6c63ff]"
            onClick={() => logout()}
          >
            Logout
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

// Reusable Desktop NavLink component
const NavLink = ({ to, children, icon, isActive, isLogout = false }) => (
  <Link
    to={to}
    className={`relative px-4 py-2 rounded-xl font-medium flex items-center gap-2
               bg-[#e0e5ec] transition duration-300
               ${
                 isActive
                   ? "shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] text-[#6c63ff]"
                   : `shadow-[4px_4px_8px_#c3c7ce,-4px_-4px_8px_#ffffff] 
                      text-[#333] hover:text-[#6c63ff] 
                      hover:shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff]`
               }
               ${isLogout ? "text-[#ff6b6b] hover:text-[#ff5252]" : ""}`}
  >
    {icon}
    {children}
  </Link>
);

// Reusable Mobile NavLink component
const MobileNavLink = ({
  to,
  children,
  icon,
  isActive,
  isLogout = false,
  onClick,
}) => (
  <Link
    to={to}
    onClick={onClick}
    className={`px-4 py-3 rounded-xl font-medium flex items-center gap-3
               bg-[#e0e5ec] transition duration-300
               ${
                 isActive
                   ? "shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff] text-[#6c63ff]"
                   : `shadow-[4px_4px_8px_#c3c7ce,-4px_-4px_8px_#ffffff] 
                      text-[#333] hover:text-[#6c63ff] 
                      hover:shadow-[inset_4px_4px_8px_#c3c7ce,inset_-4px_-4px_8px_#ffffff]`
               }
               ${isLogout ? "text-[#ff6b6b] hover:text-[#ff5252]" : ""}`}
  >
    {icon}
    {children}
  </Link>
);

export default Navbar;
