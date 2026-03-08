import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { applyForJob } from "../store/slices/applicationSlice";
import { toast } from "react-toastify";

const ApplicationForm = ({ jobId, onSuccess }) => {
  const [resumeFile, setResumeFile] = useState(null);
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.applications);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resumeFile) {
      toast.error("Please upload a resume");
      return;
    }

    const formData = new FormData();
    formData.append("jobId", jobId);
    formData.append("resume", resumeFile);

    try {
      await dispatch(applyForJob(formData)).unwrap();
      toast.success("Application submitted successfully!");
      if (onSuccess) onSuccess();
    } catch (error) {
      toast.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Upload Resume (PDF or Word)
        </label>
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setResumeFile(e.target.files[0])}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
};

export default ApplicationForm;
