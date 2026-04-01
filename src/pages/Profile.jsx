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
    const confirmDelete = window.confirm("Are you sure?");
    if (!confirmDelete) return;

    try {
      const res = await deleteUserAPI(userId);

      if (res.status === 200) {
        alert("User deleted");
        sessionStorage.removeItem("userId");
        navigate("/");
      }
    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  return (
    <div
      className="relative min-h-screen flex justify-center items-center bg-cover bg-center"
      style={{
        backgroundImage: `url("https://images.unsplash.com/photo-1498050108023-c5249f4df085")`,
      }}
    >
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      <Card className="w-[420px] backdrop-blur-lg bg-white/90 shadow-2xl rounded-2xl relative z-10 text-center p-5">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xl font-bold">
            {user.username ? user.username[0].toUpperCase() : "U"}
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-4">My Profile</h2>

        <p className="text-gray-700 text-lg">
          <span className="font-semibold">Username:</span> {user.username}
        </p>
        <p className="text-gray-700 text-lg mt-2">
          <span className="font-semibold">Email:</span> {user.email}
        </p>
        <div className="mt-5">
                  <p className="text-gray-700 text-lg font-semibold">Resume</p>
        
                  {user?.resume ? (
                    <div className="flex flex-col gap-2 mt-2">
        
                      <a
                        href={`http://localhost:3000/uploads/${user.resume}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                          View Resume
                        </Button>
                      </a>
                    </div>
                  ) : (
                    <p className="text-gray-500 mt-2 text-sm">
                      No resume uploaded
                    </p>
                  )}
                </div>
        

        <hr className="my-4" />

        <div className="flex gap-3 justify-center">
          <Link to="/update" className="w-full">
            <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold">
              Edit
            </Button>
          </Link>

          <Button
            onClick={handleDelete}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold"
          >
            Delete
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default Profile;
