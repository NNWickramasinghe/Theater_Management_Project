import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import validation from "../utils/LoginValidation";
import axios from "axios";

function Login() {
  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [backendError, setBackendError] = useState([]);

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

    if (validationErrors.email === "" && validationErrors.password === "") {
      axios
        .post("http://localhost:8081/login", values)
        .then((res) => {
          if (res.data.errors) {
            setBackendError(res.data.errors);
          } else {
            setBackendError([]);
            if (res.data.Login) {
              localStorage.setItem("token", res.data.token);
              localStorage.setItem("user", JSON.stringify(res.data.user));

              // Check user role and navigate accordingly
              if (res.data.user.role === "admin") {
                navigate("/home"); // Admin goes to MainPage
              } else {
                navigate("/userhome"); // Regular user goes to UserHome
              }
            } else {
              alert("Please Check Login Details.");
            }
          }
        })
        .catch((err) => console.log(err));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md border border-gray-200">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Login
        </h2>
        <form onSubmit={handleSubmit}>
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
              onChange={handleInput}
              name="email"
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
              onChange={handleInput}
              name="password"
            />
            {errors.password && (
              <span className="text-red-500 mb-4 text-sm">
                {errors.password}
              </span>
            )}
          </div>
          <div className="mb-3">
            <button
              type="submit"
              className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 font-medium cursor-pointer"
            >
              Log in
            </button>
          </div>
          <Link
            to="/signup"
            className="block w-full bg-green-600 text-white py-3 rounded-lg text-center hover:bg-green-700"
          >
            Create Account
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Login;
