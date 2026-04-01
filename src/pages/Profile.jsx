import React, { useEffect, useState } from "react";
import { Card, Button } from "flowbite-react";
import { Link, useNavigate } from "react-router-dom";
import { getOneUserAPI, deleteUserAPI } from "../services/allAPIs";

function Profile() {

  const [user, setUser] = useState({});
  const navigate = useNavigate();

  const userId = sessionStorage.getItem("userId");

  const getUser = async () => {
    try {
      const res = await getOneUserAPI(userId);
      console.log(res);

      if (res.status === 200) {
        setUser(res.data.oneUser);
      }

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    try {
      const res = await deleteUserAPI(userId);

      if (res.status === 200) {
        alert("User deleted successfully");
        sessionStorage.removeItem("userId");
        navigate("/");
      }

    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <Card className="w-[400px] text-center shadow-xl">

        <h2 className="text-2xl font-bold mb-4">Profile</h2>

        <p className="text-lg">
          <strong>Username:</strong> {user.username}
        </p>

        <p className="text-lg mt-2">
          <strong>Email:</strong> {user.email}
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