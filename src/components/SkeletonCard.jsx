function SkeletonCard() {
  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900">
      {/* Image Skeleton */}
      <div className="h-64 w-full animate-pulse bg-linear-to-r from-slate-200 via-slate-300 to-slate-200 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800"></div>

      <div className="space-y-5 p-6">
        {/* Top Row */}
        <div className="flex items-center justify-between">
          <div className="h-7 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800"></div>

          <div className="h-7 w-14 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800"></div>
        </div>

        {/* Title */}
        <div className="space-y-3">
          <div className="h-6 w-4/5 animate-pulse rounded bg-slate-200 dark:bg-slate-800"></div>

          <div className="h-6 w-2/3 animate-pulse rounded bg-slate-200 dark:bg-slate-800"></div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <div className="h-4 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800"></div>

          <div className="h-4 w-11/12 animate-pulse rounded bg-slate-200 dark:bg-slate-800"></div>

          <div className="h-4 w-4/5 animate-pulse rounded bg-slate-200 dark:bg-slate-800"></div>
        </div>

        {/* Price */}
        <div className="h-10 w-28 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800"></div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <div className="h-12 flex-1 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800"></div>

          <div className="h-12 flex-1 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800"></div>
        </div>
      </div>
    </div>
  );
}

export default SkeletonCard;
