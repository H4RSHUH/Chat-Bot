export default function Typing() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
        🤖
      </div>

      <div className="bg-slate-800 px-4 py-2 rounded-xl flex gap-1">
        <span className="dot"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>
    </div>
  );
}
