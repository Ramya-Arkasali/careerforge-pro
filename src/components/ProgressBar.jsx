const ProgressBar = ({ value }) => {
  return (
    <div className="w-full h-[6px] bg-gray-800 rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500"
        style={{ width: `${value}%` }}
      />
    </div>
  );
};

export default ProgressBar;
