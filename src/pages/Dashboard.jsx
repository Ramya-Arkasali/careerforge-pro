import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#070D18] text-white px-10 py-10">

      <h1 className="text-4xl font-bold">
        Admin <span className="text-cyan-400">Dashboard</span>
      </h1>

      <p className="text-gray-400 mt-2">
        Welcome back, stylishgraphica! Monitor performance and manage your account.
      </p>

      <button
        onClick={() => navigate("/create-resume")}
        className="mt-6 px-6 py-3 bg-cyan-400 text-black rounded-lg font-semibold"
      >
        + Create New Resume
      </button>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10">
        <Stat title="Total Resumes" value="0" />
        <Stat title="Average ATS Score" value="0%" />
        <Stat title="High Performers (80+)" value="0" />
        <Stat title="Total Analyses" value="5" />
      </div>

      {/* Empty State */}
      <div className="mt-24 text-center text-gray-400">
        <h2 className="text-xl text-white">No Resumes Yet</h2>
        <p className="mt-2">
          Get started by creating your first resume and see how it performs.
        </p>

        <button
          onClick={() => navigate("/create-resume")}
          className="mt-6 px-6 py-3 bg-cyan-400 text-black rounded-lg"
        >
          + Create Your First Resume
        </button>
      </div>
    </div>
  );
};

const Stat = ({ title, value }) => (
  <div className="bg-[#0A1220] border border-cyan-900 rounded-xl p-6">
    <p className="text-2xl font-bold">{value}</p>
    <p className="text-gray-400 text-sm mt-1">{title}</p>
  </div>
);

export default Dashboard;



