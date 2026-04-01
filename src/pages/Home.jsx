import React, { useEffect, useState } from "react";
import { Card, Button } from "flowbite-react";
import { Link } from "react-router-dom";
import { getUsersAPI } from "../services/allAPIs";

function Home() {

  const [users, setUsers] = useState([]);

  const getAllUsers = async () => {
    try {
      const response = await getUsersAPI();
      console.log(response);

      if (response.status === 200) {
        setUsers(response.data.allUsers);
      }

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  return (
    <div className="p-5 bg-gray-100 min-h-screen">

      <h2 className="text-2xl font-bold mb-5 text-center">
        All Users
      </h2>

      <div className="grid md:grid-cols-3 gap-5">

        {users.length > 0 ? (
          users.map((item) => (
            <Card key={item._id} className="shadow-md hover:shadow-lg transition">
              
              <h3 className="text-xl font-semibold">{item.username}</h3>
              <p className="text-gray-600">{item.email}</p>

              <Link to={`/user/${item._id}`}>
                <Button size="sm" className="mt-3 w-full">
                  View Profile
                </Button>
              </Link>

            </Card>
          ))
        ) : (
          <p className="text-center col-span-3">No users found</p>
        )}

      </div>
    </div>
  );
}

export default Home;