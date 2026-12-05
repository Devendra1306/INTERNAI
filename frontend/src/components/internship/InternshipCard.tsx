import { Bookmark, BookmarkCheck, ExternalLink, MapPin, Wifi, DollarSign } from 'lucide-react';
import type { Internship } from '../../types';
import SkillBadge from '../ui/SkillBadge';
import MatchScore from '../ui/MatchScore';
import Badge from '../ui/Badge';

interface InternshipCardProps {
  internship: Internship;
  matchScore?: number;
  isRecommendation?: boolean;
  isSaved: boolean;
  onSave: () => void;
  onUnsave: () => void;
  onClick: () => void;
}

function getInitialsGradient(name: string) {
  const colors = [
    'from-fuchsia-500 to-purple-600',
    'from-blue-500 to-cyan-600',
    'from-green-500 to-teal-600',
    'from-orange-500 to-red-600',
    'from-indigo-500 to-purple-600',
  ];
  const idx = name.charCodeAt(0) % colors.length;
  return colors[idx];
}

function isNew(postedDate?: string) {
  if (!postedDate) return false;
  const diff = Date.now() - new Date(postedDate).getTime();
  return diff < 3 * 24 * 60 * 60 * 1000;
}

export function InternshipCard({ internship, matchScore, isSaved, onSave, onUnsave, onClick }: InternshipCardProps) {
  const initials = internship.company.slice(0, 2).toUpperCase();
  const gradient = getInitialsGradient(internship.company);
  const displayedSkills = internship.skills.slice(0, 3);
  const extraSkills = internship.skills.length - 3;

  return (
    <div
      className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-200/60 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
            {initials}
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">{internship.company}</p>
            {isNew(internship.posted_date) && (
              <Badge variant="success" className="mt-0.5">New</Badge>
            )}
          </div>
        </div>
        {matchScore !== undefined && (
          <MatchScore score={matchScore} size="sm" />
        )}
      </div>

      {/* Title */}
      <h3 className="font-semibold text-gray-900 text-sm mb-2 truncate">{internship.title}</h3>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3 text-xs text-gray-500">
        {internship.location && (
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" /> {internship.location}
          </span>
        )}
        {internship.is_remote && (
          <span className="flex items-center gap-1 text-green-600">
            <Wifi className="w-3 h-3" /> Remote
          </span>
        )}
        {internship.salary_min && (
          <span className="flex items-center gap-1">
            <DollarSign className="w-3 h-3" />
            {internship.salary_min.toLocaleString()}
            {internship.salary_max ? `–${internship.salary_max.toLocaleString()}` : '+'}
            {internship.currency ? ` ${internship.currency}` : ''}/{internship.salary_period || 'mo'}
          </span>
        )}
      </div>

      {/* Skills */}
      {internship.skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {displayedSkills.map((s) => <SkillBadge key={s} name={s} />)}
          {extraSkills > 0 && (
            <span className="text-xs text-gray-400 self-center">+{extraSkills} more</span>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 mt-auto pt-2 border-t border-gray-50" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={isSaved ? onUnsave : onSave}
          className="p-1.5 rounded-lg text-gray-400 hover:text-fuchsia-500 hover:bg-fuchsia-50 transition-colors"
        >
          {isSaved ? <BookmarkCheck className="w-4 h-4 text-fuchsia-500" /> : <Bookmark className="w-4 h-4" />}
        </button>
        {internship.apply_url && (
          <a
            href={internship.apply_url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto flex items-center gap-1 px-3 py-1.5 rounded-lg bg-fuchsia-500 text-white text-xs font-semibold hover:bg-fuchsia-600 transition-colors"
          >
            Apply <ExternalLink className="w-3 h-3" />
          </a>
        )}
        <button
          onClick={onClick}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 text-xs font-medium hover:bg-gray-50 transition-colors"
        >
          Details
        </button>
      </div>
    </div>
  );
}

export default InternshipCard;
