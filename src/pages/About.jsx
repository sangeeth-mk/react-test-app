import React from "react";

const About = () => {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">About Us</h1>
      <p className="text-gray-700 text-lg leading-relaxed">
        We are a passionate team dedicated to delivering top-quality web experiences.
        Our mission is to build fast, modern, and user-friendly applications that solve real-world problems.
      </p>
      <div className="mt-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Our Values</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Customer Satisfaction</li>
          <li>Innovation</li>
          <li>Integrity</li>
          <li>Teamwork</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
