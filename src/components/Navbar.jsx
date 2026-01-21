import { Link, useNavigate } from "react-router-dom";
import GoogleSignIn from "./GoogleSignIn";
import { useAuth } from "../context/AuthContext";


const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-[#0A1220] border-b border-cyan-900">

      {/* Logo */}
      <div className="flex items-center gap-2 text-white font-bold text-lg">
        ⚡ CareerForge Pro
      </div>

      {/* Links */}
      <div className="hidden md:flex gap-8 text-gray-400">
        <Link to="/">Home</Link>
        <Link to="/features">Features</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {!user ? (
          <GoogleSignIn />
        ) : (
          <>
            <button
            onClick={() => navigate("/dashboard")}
               className="px-5 py-2 border border-cyan-400 text-cyan-400 rounded-lg hover:bg-cyan-400 hover:text-black transition"
            >
            Dashboard
            </button>

            {/* Profile */}
            <div className="flex items-center gap-3">
              <img
                src={user.avatar}
                alt="profile"
                className="w-9 h-9 rounded-full border border-cyan-400"
              />
              <span className="text-sm text-gray-300">
                {user.name}
              </span>
              <button
                onClick={logout}
                className="text-red-400 text-sm"
              >
                Logout
              </button>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

