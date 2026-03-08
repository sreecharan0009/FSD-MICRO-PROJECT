import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/slices/authSlice";

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="bg-indigo-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="text-2xl font-bold tracking-tight">
            JobPortal
          </Link>

          <div className="flex items-center gap-6">
            <Link to="/jobs" className="hover:text-indigo-200 transition">
              Jobs
            </Link>

            {user ? (
              <>
                {user.role === "recruiter" && (
                  <Link
                    to="/recruiter/dashboard"
                    className="hover:text-indigo-200 transition"
                  >
                    Dashboard
                  </Link>
                )}
                {user.role === "jobseeker" && (
                  <Link
                    to="/dashboard"
                    className="hover:text-indigo-200 transition"
                  >
                    Dashboard
                  </Link>
                )}
                {user.role === "admin" && (
                  <Link
                    to="/admin/dashboard"
                    className="hover:text-indigo-200 transition"
                  >
                    Admin
                  </Link>
                )}
                <span className="text-indigo-200 text-sm">
                  Hi, {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-indigo-500 hover:bg-indigo-400 px-4 py-2 rounded-lg text-sm transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hover:text-indigo-200 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-white text-indigo-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-50 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
