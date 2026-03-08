import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserApplications } from "../store/slices/applicationSlice";

const UserDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { userApplications, loading } = useSelector(
    (state) => state.applications
  );

  useEffect(() => {
    dispatch(fetchUserApplications());
  }, [dispatch]);

  const statusColor = {
    applied: "bg-blue-100 text-blue-700",
    shortlisted: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back, {user?.name}!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-500 text-sm font-medium">
            Total Applications
          </h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {userApplications.length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-500 text-sm font-medium">Shortlisted</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {userApplications.filter((a) => a.status === "shortlisted").length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-500 text-sm font-medium">Pending</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {userApplications.filter((a) => a.status === "applied").length}
          </p>
        </div>
      </div>

      {/* Applications List */}
      <div className="bg-white rounded-xl shadow-md">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            My Applications
          </h2>
        </div>

        {loading && (
          <div className="p-8 text-center text-gray-500">
            Loading applications...
          </div>
        )}

        {!loading && userApplications.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <p>You haven&apos;t applied to any jobs yet.</p>
          </div>
        )}

        <div className="divide-y">
          {userApplications.map((app) => (
            <div key={app._id} className="p-6 flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-gray-900">
                  {app.job?.title || "Job Removed"}
                </h3>
                <p className="text-gray-600 text-sm">
                  {app.job?.company} • {app.job?.location}
                </p>
                <p className="text-gray-400 text-xs mt-1">
                  Applied: {new Date(app.createdAt).toLocaleDateString()}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
                  statusColor[app.status]
                }`}
              >
                {app.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
