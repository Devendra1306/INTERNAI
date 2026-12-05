import { X } from 'lucide-react';

interface SkillBadgeProps {
  name: string;
  variant?: 'matched' | 'missing' | 'default';
  removable?: boolean;
  onRemove?: () => void;
}

export function SkillBadge({ name, variant = 'default', removable = false, onRemove }: SkillBadgeProps) {
  const variants = {
    matched: 'bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200',
    missing: 'bg-white text-gray-500 border border-gray-300',
    default: 'bg-gray-100 text-gray-700 border border-transparent',
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]}`}>
      {name}
      {removable && onRemove && (
        <button
          onClick={onRemove}
          className="ml-0.5 hover:text-red-500 transition-colors rounded-full"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  );
}

export default SkillBadge;
