export default function ChatBubble({ role, content, isLoading }) {
  const isAI = role === 'assistant';

  if (isLoading) {
    return (
      <div className="flex items-start gap-3 fade-in">
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
          </svg>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
          <div className="flex gap-1 items-center h-5">
            <span className="w-2 h-2 rounded-full bg-slate-400 typing-dot" />
            <span className="w-2 h-2 rounded-full bg-slate-400 typing-dot" />
            <span className="w-2 h-2 rounded-full bg-slate-400 typing-dot" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-start gap-3 fade-in ${isAI ? '' : 'flex-row-reverse'}`}>
      {isAI ? (
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
          </svg>
        </div>
      ) : (
        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
      )}
      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed
          ${isAI
            ? 'bg-white border border-slate-200 rounded-tl-sm text-slate-800'
            : 'bg-blue-600 text-white rounded-tr-sm'
          }`}
      >
        {content}
      </div>
    </div>
  );
}
