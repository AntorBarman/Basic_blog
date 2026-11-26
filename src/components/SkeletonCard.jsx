export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 animate-pulse">
      <div className="flex justify-between mb-4">
        <div className="h-6 w-24 bg-slate-200 rounded-full"></div>
        <div className="h-4 w-16 bg-slate-200 rounded"></div>
      </div>
      <div className="h-6 w-3/4 bg-slate-200 rounded mb-2"></div>
      <div className="h-6 w-1/2 bg-slate-200 rounded mb-4"></div>
      <div className="space-y-2 mb-6">
        <div className="h-4 w-full bg-slate-200 rounded"></div>
        <div className="h-4 w-5/6 bg-slate-200 rounded"></div>
        <div className="h-4 w-2/3 bg-slate-200 rounded"></div>
      </div>
      <div className="h-10 w-full bg-slate-200 rounded-lg"></div>
    </div>
  );
}