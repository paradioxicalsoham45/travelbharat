export default function Loading({
  message = "Exploring India...",
  fullScreen = true,
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center bg-white ${
        fullScreen ? "min-h-screen" : "min-h-[60vh]"
      }`}
      role="status"
      aria-live="polite"
    >
      {/* Animated Loader */}
      <div className="relative flex items-center justify-center w-20 h-20 mb-6">
        {/* Outer rotating ring */}
        <div className="absolute inset-0 rounded-full border-4 border-orange-100 border-t-orange-600 animate-spin" />

        {/* Inner circle */}
        <div className="w-14 h-14 rounded-full bg-orange-50 flex items-center justify-center animate-pulse">
          {/* Compass icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="w-7 h-7 text-orange-600"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="m16.2 7.8-2.8 5.6-5.6 2.8 2.8-5.6 5.6-2.8Z" />
          </svg>
        </div>
      </div>

      {/* Brand / Message */}
      <h2 className="text-xl font-bold text-gray-800 tracking-tight">
        Exploring <span className="text-orange-600">India</span>
      </h2>

      <p className="text-sm text-gray-500 mt-2">{message}</p>

      {/* Loading dots */}
      <div className="flex items-center gap-1.5 mt-5">
        <span className="w-2 h-2 bg-orange-300 rounded-full animate-bounce [animation-delay:-0.3s]" />
        <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
        <span className="w-2 h-2 bg-orange-600 rounded-full animate-bounce" />
      </div>

      <p className="text-xs text-gray-400 mt-6 tracking-wide">
        DISCOVER · EXPLORE · EXPERIENCE
      </p>
    </div>
  );
}
