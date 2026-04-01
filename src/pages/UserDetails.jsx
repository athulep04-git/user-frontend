import React, { useEffect, useState } from "react";
import { Card } from "flowbite-react";
import { useParams } from "react-router-dom";
import { getOneUserAPI } from "../services/allAPIs";

function UserDetails() {

  const { id } = useParams();

  const [user, setUser] = useState({});

  const getUser = async () => {
    try {
      const res = await getOneUserAPI(id);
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
  }, [id]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <Card className="w-[400px] text-center shadow-xl">

        <h2 className="text-2xl font-bold mb-4">User Details</h2>

        <p className="text-lg">
          <strong>Username:</strong> {user.username}
        </p>

        <p className="text-lg mt-2">
          <strong>Email:</strong> {user.email}
        </p>

      </Card>
    </div>
  );
}

export default UserDetails;