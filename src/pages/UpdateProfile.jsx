import React, { useEffect, useState } from "react";
import { Button, Label, TextInput, Card } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import { getOneUserAPI, updateUserAPI } from "../services/allAPIs";

function UpdateProfile() {
  const [resume, setResume] = useState(null);
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const userId = sessionStorage.getItem("userId");

  const getUser = async () => {
    try {
      const res = await getOneUserAPI(userId);

      if (res.status === 200) {
        setUserData(res.data.oneUser);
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
      const formData = new FormData();

      formData.append("username", username);
      formData.append("email", email);
      formData.append("password", password);

      if (resume) {
        formData.append("resume", resume);
      }

      const res = await updateUserAPI(userId, formData);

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
    <div
      className="relative min-h-screen flex justify-center items-center bg-cover bg-center"
      style={{
        backgroundImage: `url("https://images.unsplash.com/photo-1519389950473-47ba0277781c")`,
      }}
    >
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      <Card className="w-[420px] backdrop-blur-lg bg-white/90 shadow-2xl rounded-2xl relative z-10 p-6">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-5">
          Update Profile
        </h2>

        <div>
          <Label value="Username" />
          <TextInput
            className="mt-1"
            value={userData.username}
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
            value={userData.password}
            onChange={(e) =>
              setUserData({ ...userData, password: e.target.value })
            }
          />
        </div>
        <div className="mt-4">
          <Label value="Upload Resume (PDF)" />
          <input
            type="file"
            accept="application/pdf"
            className="mt-1 block w-full text-sm text-gray-700 border rounded-lg p-2"
            onChange={(e) => {
              const file = e.target.files[0];
              if (!file) return;
              if (file.type !== "application/pdf") {
                alert("Only PDF files are allowed");
                e.target.value = "";
                setResume(null);
                return;
              }

              setResume(file);
            }}
          />
        </div>

        <div className="flex gap-3 mt-6">
          <Button
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold"
            onClick={handleUpdate}
          >
            Update
          </Button>

          <Button
            className="w-full bg-gray-400 hover:bg-gray-500 text-white font-semibold"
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
