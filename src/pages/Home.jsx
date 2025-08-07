import React from "react";

const Home = () => {
  return (
    <div className="p-8 text-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">Welcome to Our Website</h1>
      <p className="text-lg text-gray-700 mb-6">
        This is the home page. Explore our services, learn more about us, and get in touch!
      </p>
      <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
        Get Started
      </button>
    </div>
  );
};

export default Home;
