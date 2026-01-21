import { useNavigate } from "react-router-dom";

const CreateResume = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#070D18] text-white px-10 py-10">

      <button
        onClick={() => navigate("/dashboard")}
        className="text-cyan-400 mb-6"
      >
        ← Back to Dashboard
      </button>

      <h1 className="text-4xl font-bold">
        Create <span className="text-cyan-400">New Resume</span>
      </h1>

      <p className="text-gray-400 mt-2">
        Add your resume details below. You can analyze it later.
      </p>

      <div className="mt-10 max-w-3xl bg-[#0A1220] border border-cyan-900 rounded-xl p-8">
        <label className="block mb-4">
          Resume Title
          <input
            className="w-full mt-2 p-3 bg-transparent border border-cyan-800 rounded-lg"
            placeholder="e.g., Software Engineer Resume 2024"
          />
        </label>

        <label className="block mt-6">
          Resume Content
          <textarea
            rows="10"
            className="w-full mt-2 p-3 bg-transparent border border-cyan-800 rounded-lg"
            placeholder="Paste your resume content here..."
          />
        </label>

        <div className="flex gap-4 mt-6">
          <button className="px-6 py-3 bg-cyan-400 text-black rounded-lg">
            Save Resume
          </button>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-6 py-3 border border-cyan-400 rounded-lg"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateResume;
