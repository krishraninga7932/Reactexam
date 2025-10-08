import React, { useState } from "react";
import { useDispatch } from "react-redux";
import auth from "../../auth";
import { ToastContainer, toast } from "react-toastify";
import { FiCoffee } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if (password.length < 6) {
      toast.error("Password must be atleast 6 characters long");
      return;
    }
    auth.signupUser(dispatch, email, password, name).then(() => {
      toast.success(`Welcome to Hotel Seaview ${name}🎉`);
      setTimeout(() => {
        navigate("/login");
      }, 1500);
      setName("");
      setEmail("");
      setPassword("");
    });
  }
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto mt-10 sm:mt-16 p-6 sm:p-10 bg-white rounded-2xl shadow-[0_10px_25px_rgba(245,158,11,0.3)] ring-1 ring-[#121212]">
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center justify-center gap-2 text-[#212121] text-center mb-2">
          <FiCoffee className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 animate-pulse text-[#212121]" />
          Hotel Seaview
        </h1>
        <p className="text-gray-500 text-sm sm:text-base text-center mb-6 sm:mb-8">
          Sign up to book your Seaview stay.
        </p>

        {/* Form Header */}
        <h2 className="text-lg sm:text-xl text-[#212121] font-bold mb-4 text-center flex justify-center items-center gap-2">
          Sign Up
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-xl border-2 border-gray-300 px-4 py-2.5 sm:py-3 text-gray-900 placeholder-gray-400 outline-none focus:border-[#212121] focus:ring-1 focus:ring-[#212121]"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-xl border-2 border-gray-300 px-4 py-2.5 sm:py-3 text-gray-900 placeholder-gray-400 outline-none focus:border-[#212121] focus:ring-1 focus:ring-[#212121]"
          />
          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-xl border-2 border-gray-300 px-4 py-2.5 sm:py-3 text-gray-900 placeholder-gray-400 outline-none focus:border-[#212121] focus:ring-1 focus:ring-[#212121]"
          />

          <button
            type="submit"
            className="bg-gradient-to-r from-[#212121] to-[#121212] text-white py-2.5 sm:py-3 rounded-xl font-medium flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.03] active:scale-95 transition-all duration-300"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-xs sm:text-sm text-gray-500 mt-5 sm:mt-6">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-[#212121] font-medium cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>

        <ToastContainer autoClose={3000} />
      </div>
    </div>
  );
};

export default SignUp;
