import React from "react";
import { Card, Button, Label, TextInput } from "flowbite-react";
import { useNavigate } from "react-router-dom";

function UpdateProfile() {
  const navigate = useNavigate();

  const handleUpdate = (e) => {
    e.preventDefault();
    alert("Profile updated");
    navigate("/profile");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <Card className="w-[400px] shadow-xl">

        <h2 className="text-2xl font-bold text-center mb-4">
          Update Profile
        </h2>

        <form onSubmit={handleUpdate}>
          
          <div>
            <Label value="Username" />
            <TextInput placeholder="Enter username" />
          </div>

          <div className="mt-3">
            <Label value="Email" />
            <TextInput type="email" placeholder="Enter email" />
          </div>

          <div className="mt-3">
            <Label value="Password" />
            <TextInput type="password" placeholder="Enter password" />
          </div>

          <Button type="submit" className="mt-4 w-full">
            Update
          </Button>

        </form>

      </Card>
    </div>
  );
}

export default UpdateProfile;