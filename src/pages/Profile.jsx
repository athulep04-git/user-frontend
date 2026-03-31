import React from "react";
import { Card, Button } from "flowbite-react";
import { Link, useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const handleDelete = () => {

    alert("User deleted");
    navigate("/");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <Card className="w-[400px] text-center shadow-xl">

        <h2 className="text-2xl font-bold mb-4">Profile</h2>

        <p className="text-lg">
          <strong>Username:</strong> Athul
        </p>

        <p className="text-lg mt-2">
          <strong>Email:</strong> athul@gmail.com
        </p>

        <div className="flex gap-3 mt-5 justify-center">
          
          
          <Link to="/update">
            <Button color="warning">Edit</Button>
          </Link>

         
          <Button color="failure" onClick={handleDelete}>
            Delete
          </Button>

        </div>

      </Card>
    </div>
  );
}

export default Profile;