import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobById, clearCurrentJob } from "../store/slices/jobSlice";
import ApplicationForm from "../components/ApplicationForm";

const JobDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentJob, loading } = useSelector((state) => state.jobs);
  const { user } = useSelector((state) => state.auth);
  const [showApply, setShowApply] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    dispatch(fetchJobById(id));
    return () => {
      dispatch(clearCurrentJob());
    };
  }, [dispatch, id]);

  if (loading || !currentJob) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        <p className="mt-2 text-gray-600">Loading job details...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {currentJob.title}
            </h1>
            <p className="text-xl text-indigo-600 font-medium mt-1">
              {currentJob.company}
            </p>
          </div>
          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-lg font-medium">
            ${currentJob.salary?.toLocaleString()}/yr
          </span>
        </div>

        <div className="flex items-center gap-6 text-gray-500 mb-6">
          <span className="flex items-center gap-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {currentJob.location}
          </span>
          <span>Posted: {new Date(currentJob.createdAt).toLocaleDateString()}</span>
          {currentJob.postedBy && (
            <span>By: {currentJob.postedBy.name}</span>
          )}
        </div>

        <div className="border-t pt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Description</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {currentJob.description}
          </p>
        </div>

        {user && user.role === "jobseeker" && !applied && (
          <div className="border-t mt-8 pt-6">
            {!showApply ? (
              <button
                onClick={() => setShowApply(true)}
                className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Apply Now
              </button>
            ) : (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Submit Your Application
                </h3>
                <ApplicationForm
                  jobId={currentJob._id}
                  onSuccess={() => {
                    setShowApply(false);
                    setApplied(true);
                  }}
                />
              </div>
            )}
          </div>
        )}

        {applied && (
          <div className="border-t mt-8 pt-6">
            <div className="bg-green-50 text-green-700 p-4 rounded-lg font-medium">
              You have successfully applied for this position!
            </div>
          </div>
        )}

        {!user && (
          <div className="border-t mt-8 pt-6 text-center">
            <p className="text-gray-600">
              Please{" "}
              <a href="/login" className="text-indigo-600 font-semibold hover:underline">
                login
              </a>{" "}
              to apply for this job.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetails;
