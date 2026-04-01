import React, { useState } from "react";
import { Button, Label, TextInput, Card } from "flowbite-react";
import { Link, useNavigate } from "react-router-dom";
import { loginAPI } from "../services/allAPIs";

function Login() {

  const [userData, setUserData] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleLogin = async () => {
    console.log(userData);

    const { email, password } = userData;
    if (!email || !password) {
      alert("Please fill all details");
      return;
    }

    try {
      const response = await loginAPI(userData);
      console.log(response);
      if (response.status === 200) {

        alert("Login successful");

        sessionStorage.setItem(
          "userId",
          response.data.existingUser._id
        );

        navigate("/home");
      }
      else{
        alert("login fail check your email and password")
      }

    } catch (err) {
      console.log(err);
      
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
            Login
          </h2>

          <div>
            <Label value="Email" />
            <TextInput
              type="email"
              className="mt-1"
              placeholder="Enter email"
              value={userData.email}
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
              value={userData.password}
              onChange={(e) =>
                setUserData({ ...userData, password: e.target.value })
              }
            />
          </div>

          <Button
            className="mt-5 w-full rounded-xl"
            onClick={handleLogin}
          >
            Login
          </Button>

          <p className="text-sm text-center mt-4 text-gray-600">
            Don't have an account?{" "}
            <Link to="/" className="text-blue-600 font-medium">
              Register
            </Link>
          </p>

        </Card>
      </div>
    </div>
  );
}

export default Login;