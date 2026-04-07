import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    console.log("Signing up with", name, email, password, phone);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-light">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        {/* Logo */}
        <h1 className="text-3xl font-extrabold text-center mb-1">
          <span className="text-primary">Groc</span>
          <span className="text-secondary">ify</span>
        </h1>
        <p className="text-center text-gray-500 text-sm mb-6">
          Create your account to get started
        </p>

        {/* Form */}
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-primary transition-all"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Phone Number</label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mt-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-primary transition-all"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-primary transition-all"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-primary transition-all"
            />
          </div>

          <button
            onClick={handleSignup}
            className="w-full bg-primary text-white font-semibold py-2.5 rounded-lg hover:bg-green-600 transition-all mt-2"
          >
            Create Account
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <hr className="flex-1 border-gray-200" />
          <span className="text-gray-400 text-xs">OR</span>
          <hr className="flex-1 border-gray-200" />
        </div>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;