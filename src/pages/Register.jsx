import React, { useState } from "react"; 
import { Button, Label, TextInput, Card } from "flowbite-react";
import { Link, useNavigate } from "react-router-dom";
import { addUserAPI } from "../services/allAPIs";

function Register() {

  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleRegister = async () => {
  console.log(userData);

  const { username, email, password } = userData;

  // ✅ validation
  if (!username || !email || !password) {
    alert("Please fill all details");
    return; // 🔥 important
  }

  try {
    const response = await addUserAPI(userData);
    console.log(response);

    if (response.status === 201) {
      alert("User registered successfully");


      navigate("/login");
    }

  } catch (err) {
    console.log(err);
    alert("Registration failed");
  }
};

  return (
    <div className="relative min-h-screen">

      <div
        className="flex justify-center items-center min-h-screen bg-cover bg-center"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1519389950473-47ba0277781c")`
        }}
      >

 
        <div className="absolute inset-0 bg-black/60 z-0"></div>

   
        <Card className="w-[400px] shadow-2xl backdrop-blur-lg bg-white/90 relative z-10 rounded-2xl">

          <h2 className="text-3xl font-bold text-center mb-5 text-gray-800">
            Create Account
          </h2>

          <div>
            <Label value="Username" />
            <TextInput
              className="mt-1"
              placeholder="Enter username"
              onChange={(e) =>
                setUserData({ ...userData, username: e.target.value })
              }
            />
          </div>

          <div className="mt-4">
            <Label value="Email" />
            <TextInput
              type="email"
              className="mt-1"
              placeholder="Enter email"
              onChange={(e) =>
                setUserData({ ...userData, email: e.target.value })
              }
            />
          </div>

          <div className="mt-4">
            <Label value="Password" />
            <TextInput
              type="password"
              className="mt-1"
              placeholder="Enter password"
              onChange={(e) =>
                setUserData({ ...userData, password: e.target.value })
              }
            />
          </div>

          <Button className="mt-5 w-full rounded-xl" onClick={handleRegister}>
            Register
          </Button>

          <p className="text-sm text-center mt-4 text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-medium">
              Login
            </Link>
          </p>

        </Card>
      </div>
    </div>
  );
}

export default Register;