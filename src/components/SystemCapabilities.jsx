import { Search, FileText, ChevronRight } from "lucide-react";

const SystemCapabilities = () => {
  return (
    <section className="px-10 py-28 bg-[#0A1220]">
      <div className="grid md:grid-cols-2 gap-16 items-start ">

        {/* LEFT CONTENT */}
        <div className="items-center">
          <h2 className="text-5xl font-bold leading-tight">
            SYSTEM <br />
            <span className="text-cyan-400">CAPABILITIES</span>
          </h2>

          <p className="mt-6 text-gray-400 max-w-md">
            Advanced modules designed to deconstruct and reconstruct your
            professional profile for maximum impact.
          </p>

          <button className="mt-8 text-cyan-400 flex items-center gap-2 hover:gap-3 transition-all">
            View Full Specs <ChevronRight size={18} />
          </button>
        </div>

        {/* RIGHT CARDS */}
        <div className="space-y-6">

          {/* Card 1 */}
          <div className="card">
            <Search className="text-cyan-400 mb-4" size={26} />
            <h3 className="text-lg font-semibold">Keyword Heatmap</h3>
            <p className="text-sm text-gray-400">
              Visual representation of semantic matches.
            </p>

            <div className="mt-4 flex justify-between items-center">
              <span className="text-cyan-400 text-xs">99.9% Accuracy</span>
              <div className="w-20 h-[2px] bg-fuchsia-500" />
            </div>
          </div>

          {/* Card 2 */}
          <div className="card">
            <FileText className="text-cyan-400 mb-4" size={26} />
            <h3 className="text-lg font-semibold">Live Preview</h3>
            <p className="text-sm text-gray-400">
              Real-time rendering of PDF output.
            </p>

            <div className="mt-4 flex justify-between items-center">
              <span className="text-cyan-400 text-xs">0ms Latency</span>
              <div className="w-20 h-[2px] bg-fuchsia-500" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="card">
            <ChevronRight className="text-cyan-400 mb-4" size={26} />
            <h3 className="text-lg font-semibold">ATS Simulator</h3>
            <p className="text-sm text-gray-400">
              Test against enterprise-grade parsing algorithms.
            </p>

            <div className="mt-4 flex justify-between items-center">
              <span className="text-cyan-400 text-xs">Enterprise Grade</span>
              <div className="w-20 h-[2px] bg-fuchsia-500" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SystemCapabilities;
