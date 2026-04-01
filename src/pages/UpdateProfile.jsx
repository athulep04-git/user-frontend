import React, { useEffect, useState } from "react";
import { Button, Label, TextInput, Card } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import { getOneUserAPI, updateUserAPI } from "../services/allAPIs";

function UpdateProfile() {

  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const userId = sessionStorage.getItem("userId");

  const getUser = async () => {
    try {
      const res = await getOneUserAPI(userId);
      console.log(res);

      if (res.status === 200) {
        setUserData(
          res.data.oneUser
        );
      }

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  const handleUpdate = async () => {
    const { username, email, password } = userData;

    if (!username || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await updateUserAPI(userId, userData);

      if (res.status === 200) {
        alert("Profile updated successfully");
        navigate("/profile");
      }

    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <Card className="w-[400px] shadow-xl">

        <h2 className="text-2xl font-bold text-center mb-4">
          Update Profile
        </h2>

        <div>
          <Label value="Username" />
          <TextInput
            value={userData.username}
            onChange={(e) =>
              setUserData({ ...userData, username: e.target.value })
            }
          />
        </div>

        <div className="mt-3">
          <Label value="Email" />
          <TextInput
            type="email"
            value={userData.email}
            onChange={(e) =>
              setUserData({ ...userData, email: e.target.value })
            }
          />
        </div>

        <div className="mt-3">
          <Label value="Password" />
          <TextInput
            type="password"
            value={userData.password}
            onChange={(e) =>
              setUserData({ ...userData, password: e.target.value })
            }
          />
        </div>

        <div className="flex gap-3 mt-4">
          <Button className="w-full" onClick={handleUpdate}>
            Update
          </Button>

          <Button
            color="gray"
            className="w-full"
            onClick={() => navigate("/profile")}
          >
            Cancel
          </Button>
        </div>

      </Card>
    </div>
  );
}

export default UpdateProfile;