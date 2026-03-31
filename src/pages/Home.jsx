import React from "react";
import { Card, Button } from "flowbite-react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="p-5 bg-gray-100 min-h-screen">

      <h2 className="text-2xl font-bold mb-5 text-center">
        All Users
      </h2>

      <div className="grid md:grid-cols-3 gap-5">

        <Card className="shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold">Athul</h3>
          <p className="text-gray-600">athul@gmail.com</p>

          <Link to="/profile">
            <Button size="sm" className="mt-3 w-full">
              View Profile
            </Button>
          </Link>
        </Card>

       
        
      </div>
    </div>
  );
}

export default Home;