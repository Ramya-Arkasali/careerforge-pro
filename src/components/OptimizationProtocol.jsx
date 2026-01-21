import { FileText, Cpu, Target } from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Data Ingestion",
    desc: "Upload your existing resume or initialize a new profile. Our system parses raw data into structured JSON.",
    icon: <FileText className="text-cyan-400" size={26} />,
    border: "border-cyan-400",
  },
  {
    id: "02",
    title: "AI Analysis Core",
    desc: "Deep learning algorithms scan for ATS compatibility, keyword density, and semantic relevance.",
    icon: <Cpu className="text-fuchsia-500" size={26} />,
    border: "border-fuchsia-500",
  },
  {
    id: "03",
    title: "Optimization & Export",
    desc: "Apply heuristic improvements and generate a compliant PDF document ready for deployment.",
    icon: <Target className="text-cyan-400" size={26} />,
    border: "border-cyan-400",
  },
];

const OptimizationProtocol = () => {
  return (
    <section className="px-10 py-24 bg-gradient-to-b from-[#0A1220] to-[#0E1B2E]">
      
      <h2 className="text-center text-4xl font-bold tracking-wide">
        OPTIMIZATION PROTOCOL
      </h2>
      <p className="text-center text-gray-400 mt-3 text-sm">
        // EXECUTING THREE-STAGE ENHANCEMENT SEQUENCE
      </p>

      <div className=" mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step) => (
          <div
            key={step.id}
            className={`relative bg-[#0E1B2E] p-8 rounded-xl border ${step.border}`}
          >
            <span className="absolute top-6 right-6 text-3xl font-bold opacity-10">
              {step.id}
            </span>

            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-black/40 mb-6">
              {step.icon}
            </div>

            <h3 className="text-xl font-semibold">{step.title}</h3>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OptimizationProtocol;
