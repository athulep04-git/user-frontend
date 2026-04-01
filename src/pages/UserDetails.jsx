import React, { useEffect, useState } from "react";
import { Card, Button } from "flowbite-react";
import { useParams } from "react-router-dom";
import { getOneUserAPI } from "../services/allAPIs";

function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState({});

  const getUser = async () => {
    try {
      const res = await getOneUserAPI(id);

      if (res.status === 200) {
        setUser(res.data.oneUser);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getUser();
  }, [id]);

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
          <div className="w-20 h-20 rounded-full bg-purple-500 flex items-center justify-center text-white text-2xl font-bold">
            {user?.username ? user.username[0].toUpperCase() : "U"}
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          User Details
        </h2>

        <p className="text-gray-700 text-lg">
          <span className="font-semibold">Username:</span>{" "}
          {user?.username || "N/A"}
        </p>

        <p className="text-gray-700 text-lg mt-2">
          <span className="font-semibold">Email:</span>{" "}
          {user?.email || "N/A"}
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
      </Card>
    </div>
  );
}

export default UserDetails;