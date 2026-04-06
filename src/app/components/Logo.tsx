export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="relative w-10 h-10 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-lg shadow-md flex items-center justify-center">
        <span className="text-white text-2xl font-bold">R</span>
      </div>
    </div>
  );
}
