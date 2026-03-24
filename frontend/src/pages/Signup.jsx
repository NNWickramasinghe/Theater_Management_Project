import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import validation from "../utils/SignupValidation";
import axios from "axios";

function Signup() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const [errors, setErrors] = useState({});

  const handleInput = (event) => {
    setValues((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validation(values);
    setErrors(validationErrors);

    if (Object.values(validationErrors).every((error) => error === "")) {
      axios
        .post("http://localhost:8081/signup", values)
        .then((res) => {
          navigate("/");
        })
        .catch((err) => console.log(err));
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md border border-gray-200">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Sign-Up
        </h2>
        <form action="" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label
              htmlFor="name"
              className="block text-gray-600 text-sm font-medium mb-1"
            >
              <strong>Name</strong>
            </label>
            <input
              type="text"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none focus:border-blue-400"
              placeholder="Enter Name"
              name="name"
              onChange={handleInput}
            />
            {errors.name && (
              <span className="text-red-500 mb-4 text-sm">{errors.name}</span>
            )}
          </div>

          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-gray-600 text-sm font-medium mb-1"
            >
              <strong>Email</strong>
            </label>
            <input
              type="email"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none focus:border-blue-400"
              placeholder="Enter Email"
              name="email"
              onChange={handleInput}
            />
            {errors.email && (
              <span className="text-red-500 mb-4 text-sm">{errors.email}</span>
            )}
          </div>

          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-gray-600 text-sm font-medium mb-1"
            >
              <strong>Password</strong>
            </label>
            <input
              type="password"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none focus:border-blue-400"
              placeholder="Enter Password"
              name="password"
              onChange={handleInput}
            />
            {errors.password && (
              <span className="text-red-500 mb-4 text-sm">
                {errors.password}
              </span>
            )}
          </div>
          {/*<div className="mb-6">
            <label
              htmlFor="type"
              className="block text-gray-600 text-sm font-medium mb-1"
            >
              <strong>Choose your type:</strong>
            </label>

            <select
              name="type"
              id="type"
              onChange={handleInput}
              className="w-full p-3 border border-gray-300 rounded-md bg-white text-gray-700 focus:ring-2 focus:ring-blue-200 focus:border-blue-400
                       outline-none cursor-pointer">
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>*/}
          <div className="mb-3">
            <button
              type="submit"
              className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 font-medium cursor-pointer"
            >
              Sign up
            </button>
          </div>

          <Link
            to="/"
            className="block w-full bg-green-600 text-white py-3 rounded-lg text-center"
          >
            Login
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Signup;
