import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchMyJobs,
  createJob,
  deleteJob,
} from "../store/slices/jobSlice";
import {
  fetchJobApplications,
  updateApplicationStatus,
} from "../store/slices/applicationSlice";
import { toast } from "react-toastify";

const RecruiterDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { myJobs, loading: jobsLoading } = useSelector((state) => state.jobs);
  const { jobApplications, loading: appsLoading } = useSelector(
    (state) => state.applications
  );

  const [showForm, setShowForm] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    salary: "",
  });

  useEffect(() => {
    dispatch(fetchMyJobs());
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    try {
      await dispatch(
        createJob({ ...formData, salary: Number(formData.salary) })
      ).unwrap();
      toast.success("Job posted successfully!");
      setFormData({ title: "", company: "", location: "", description: "", salary: "" });
      setShowForm(false);
    } catch (error) {
      toast.error(error);
    }
  };

  const handleDeleteJob = async (id) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      try {
        await dispatch(deleteJob(id)).unwrap();
        toast.success("Job deleted");
      } catch (error) {
        toast.error(error);
      }
    }
  };

  const handleViewApplicants = (jobId) => {
    setSelectedJobId(jobId);
    dispatch(fetchJobApplications(jobId));
  };

  const handleStatusChange = async (appId, status) => {
    try {
      await dispatch(updateApplicationStatus({ id: appId, status })).unwrap();
      toast.success("Status updated");
    } catch (error) {
      toast.error(error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Recruiter Dashboard
          </h1>
          <p className="text-gray-600 mt-1">Welcome, {user?.name}!</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          {showForm ? "Cancel" : "+ Post New Job"}
        </button>
      </div>

      {/* Create Job Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Post a New Job
          </h2>
          <form onSubmit={handleCreateJob} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="title"
                placeholder="Job Title"
                required
                value={formData.title}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                required
                value={formData.company}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
              <input
                type="text"
                name="location"
                placeholder="Location"
                required
                value={formData.location}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
              <input
                type="number"
                name="salary"
                placeholder="Salary (annual)"
                required
                value={formData.salary}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
            </div>
            <textarea
              name="description"
              placeholder="Job Description"
              required
              rows={4}
              value={formData.description}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            />
            <button
              type="submit"
              disabled={jobsLoading}
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
            >
              {jobsLoading ? "Posting..." : "Post Job"}
            </button>
          </form>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-500 text-sm font-medium">Posted Jobs</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {myJobs.length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-500 text-sm font-medium">
            Viewing Applications For
          </h3>
          <p className="text-lg font-semibold text-indigo-600 mt-2">
            {selectedJobId
              ? myJobs.find((j) => j._id === selectedJobId)?.title || "—"
              : "Select a job"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* My Jobs */}
        <div className="bg-white rounded-xl shadow-md">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold text-gray-900">My Jobs</h2>
          </div>

          {jobsLoading && (
            <div className="p-8 text-center text-gray-500">Loading...</div>
          )}

          {!jobsLoading && myJobs.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              No jobs posted yet.
            </div>
          )}

          <div className="divide-y max-h-[500px] overflow-y-auto">
            {myJobs.map((job) => (
              <div key={job._id} className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{job.title}</h3>
                    <p className="text-sm text-gray-600">
                      {job.company} • {job.location}
                    </p>
                    <p className="text-sm text-green-600 font-medium">
                      ${job.salary?.toLocaleString()}/yr
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleViewApplicants(job._id)}
                      className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                    >
                      Applicants
                    </button>
                    <button
                      onClick={() => handleDeleteJob(job._id)}
                      className="text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Applicants */}
        <div className="bg-white rounded-xl shadow-md">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold text-gray-900">Applicants</h2>
          </div>

          {!selectedJobId && (
            <div className="p-8 text-center text-gray-500">
              Select a job to view applicants.
            </div>
          )}

          {selectedJobId && appsLoading && (
            <div className="p-8 text-center text-gray-500">Loading...</div>
          )}

          {selectedJobId && !appsLoading && jobApplications.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              No applicants yet.
            </div>
          )}

          <div className="divide-y max-h-[500px] overflow-y-auto">
            {jobApplications.map((app) => (
              <div key={app._id} className="p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {app.user?.name}
                    </h3>
                    <p className="text-sm text-gray-600">{app.user?.email}</p>
                    <a
                      href={`/uploads/${app.resume}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 text-sm hover:underline"
                    >
                      View Resume
                    </a>
                  </div>
                  <select
                    value={app.status}
                    onChange={(e) =>
                      handleStatusChange(app._id, e.target.value)
                    }
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option value="applied">Applied</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;
