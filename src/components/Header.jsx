import React from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
  Button,
} from "flowbite-react";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const userId = sessionStorage.getItem("userId");

  const handleLogout = () => {
    sessionStorage.removeItem("userId");
    navigate("/login");
  };

  return (
    <Navbar
      fluid
      className="bg-gray-900 shadow-lg px-4 py-2 z-50 relative"
      rounded
    >
      <NavbarBrand as={Link} to="/" className="flex items-center gap-2">
        <span className="text-white text-lg font-semibold">
          <span className="font-bold text-xl">UserApp</span>
        </span>
      </NavbarBrand>

      <NavbarToggle className="text-white" />

      <NavbarCollapse>
        <div className="flex flex-col md:flex-row md:items-center md:gap-6">
          

          {!userId && (
            <>
              <NavbarLink
                as={Link}
                to="/"
                className="text-white hover:text-gray-300"
              >
                Register
              </NavbarLink>

              <NavbarLink
                as={Link}
                to="/login"
                className="text-white hover:text-gray-300"
              >
                Login
              </NavbarLink>
            </>
          )}

          {userId && (
            <>
            <NavbarLink
            as={Link}
            to="/home"
            className="text-white hover:text-gray-300"
          >
            Home
          </NavbarLink>
              <NavbarLink
                as={Link}
                to="/profile"
                className="text-white hover:text-gray-300"
              >
                Profile
              </NavbarLink>

              <Button
                size="xs"
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white"
              >
                Logout
              </Button>
            </>
          )}
        </div>
      </NavbarCollapse>
    </Navbar>
  );
}

export default Header;
