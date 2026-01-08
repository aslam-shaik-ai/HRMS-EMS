import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../api/authApi";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await login({ username, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role)
      console.log("Login Response: ",res.data)
      navigate("/");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-stone-900">
      {/* Modern Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gray-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-stone-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-gray-500/5 to-stone-500/5 rounded-full blur-3xl animate-spin-slow"></div>
        
        {/* Floating Particles */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-gray-400/30 rounded-full animate-bounce delay-300"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-stone-400/40 rounded-full animate-bounce delay-700"></div>
        <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-gray-400/30 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute bottom-20 right-20 w-2 h-2 bg-stone-400/30 rounded-full animate-bounce delay-500"></div>
      </div>

      {/* Original Content with Modern Background */}
      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-16 px-10">

        {/* LEFT: LOGIN */}
        <div className="flex items-center justify-center text-white">
          <div className="w-full max-w-md">
            <h1 className="text-2xl font-bold mb-1">Welcome Back 👋</h1>
            <p className="text-gray-100 mb-6">Please enter your details</p>

            <input className="w-full mb-4 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-500 outline-none" placeholder="Enter Username" value={username} onChange={(e) => setUsername(e.target.value)} />

            <input type="password" className="w-full mb-6 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-500 outline-none" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} />

            <button onClick={handleLogin} className="w-full bg-gray-700 hover:bg-gray-800 text-white py-3 rounded-lg font-semibold">Login →</button>

            <p className="text-xmd text-gray-400 mt-7 text-center">© 2026 EMS By Shaik Aslam. All rights reserved.</p>
          </div>
        </div>

        {/* RIGHT: ILLUSTRATION */}
        <div className="flex items-center justify-center">
          <div className="max-w-md text-center">
            <h2 className="text-2xl font-bold text-gray-400 mb-3">Seamless work experience</h2>
            <p className="text-gray-100 mb-6">Everything you need in an easily customizable HR dashboard.</p>

            <img src="/login.png" alt="Work illustration" className="w-full max-w-xs mx-auto" />
          </div>
        </div>

      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
}