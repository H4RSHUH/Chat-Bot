export default function Message({ role, content }) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && <Avatar type="bot" />}
      
      <div
        className={`max-w-[70%] px-4 py-2 rounded-xl text-sm ${
          isUser
            ? "bg-blue-600 text-white rounded-br-none"
            : "bg-slate-800 text-white rounded-bl-none"
        }`}
      >
        {content}
      </div>

      {isUser && <Avatar type="user" />}
    </div>
  );
}

function Avatar({ type }) {
  return (
    <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm mx-2">
      {type === "bot" ? "🤖" : "👤"}
    </div>
  );
}
