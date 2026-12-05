interface SkeletonProps {
  variant?: 'card' | 'text' | 'avatar' | 'table-row';
  className?: string;
}

function ShimmerBox({ className = '' }: { className?: string }) {
  return (
    <div className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-[shimmer_1.5s_infinite] rounded ${className}`} />
  );
}

export function LoadingSkeleton({ variant = 'card', className = '' }: SkeletonProps) {
  if (variant === 'card') {
    return (
      <div className={`bg-white rounded-2xl border border-gray-100 p-5 ${className}`}>
        <div className="flex items-center gap-3 mb-4">
          <ShimmerBox className="w-10 h-10 rounded-xl" />
          <div className="flex-1">
            <ShimmerBox className="h-4 w-32 mb-1.5 rounded-md" />
            <ShimmerBox className="h-3 w-20 rounded-md" />
          </div>
        </div>
        <ShimmerBox className="h-5 w-full mb-2 rounded-md" />
        <ShimmerBox className="h-4 w-3/4 mb-4 rounded-md" />
        <div className="flex gap-2">
          <ShimmerBox className="h-6 w-16 rounded-full" />
          <ShimmerBox className="h-6 w-16 rounded-full" />
          <ShimmerBox className="h-6 w-16 rounded-full" />
        </div>
      </div>
    );
  }

  if (variant === 'text') {
    return (
      <div className={`space-y-2 ${className}`}>
        <ShimmerBox className="h-4 w-full rounded-md" />
        <ShimmerBox className="h-4 w-5/6 rounded-md" />
        <ShimmerBox className="h-4 w-4/6 rounded-md" />
      </div>
    );
  }

  if (variant === 'avatar') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <ShimmerBox className="w-10 h-10 rounded-full" />
        <div className="flex-1">
          <ShimmerBox className="h-4 w-32 mb-1.5 rounded-md" />
          <ShimmerBox className="h-3 w-20 rounded-md" />
        </div>
      </div>
    );
  }

  if (variant === 'table-row') {
    return (
      <div className={`flex gap-4 py-3 ${className}`}>
        <ShimmerBox className="h-4 w-1/4 rounded-md" />
        <ShimmerBox className="h-4 w-1/4 rounded-md" />
        <ShimmerBox className="h-4 w-1/4 rounded-md" />
        <ShimmerBox className="h-4 w-1/4 rounded-md" />
      </div>
    );
  }

  return <ShimmerBox className={className} />;
}

export default LoadingSkeleton;
