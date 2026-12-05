import { useState } from 'react';
import { X, ChevronDown, ChevronUp, Bookmark, BookmarkCheck, ExternalLink, MapPin, Wifi, DollarSign, Briefcase, Calendar } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import type { Internship } from '../../types';
import MatchScore from '../ui/MatchScore';
import SkillBadge from '../ui/SkillBadge';
import Button from '../ui/Button';

interface InternshipDetailPanelProps {
  internship: Internship;
  matchScore?: number;
  scoreBreakdown?: Record<string, number>;
  aiExplanation?: string;
  matchedSkills?: string[];
  missingSkills?: string[];
  isSaved: boolean;
  onSave: () => void;
  onUnsave: () => void;
  onClose?: () => void;
}

export function InternshipDetailPanel({
  internship, matchScore, scoreBreakdown, aiExplanation,
  matchedSkills = [], missingSkills = [], isSaved, onSave, onUnsave, onClose
}: InternshipDetailPanelProps) {
  const [showFullDesc, setShowFullDesc] = useState(false);
  const desc = internship.description || '';
  const shortDesc = desc.slice(0, 500);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-fuchsia-50 to-purple-50 p-6 border-b border-gray-100">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900 mb-1">{internship.title}</h2>
            <p className="text-fuchsia-600 font-semibold mb-3">{internship.company}</p>
            <div className="flex flex-wrap gap-3 text-sm text-gray-600">
              {internship.location && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{internship.location}</span>}
              {internship.is_remote && <span className="flex items-center gap-1 text-green-600"><Wifi className="w-4 h-4" />Remote</span>}
              {internship.employment_type && <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" />{internship.employment_type}</span>}
              {internship.posted_date && <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{new Date(internship.posted_date).toLocaleDateString()}</span>}
              {internship.salary_min && (
                <span className="flex items-center gap-1 text-green-600 font-medium">
                  <DollarSign className="w-4 h-4" />
                  {internship.salary_min.toLocaleString()}{internship.salary_max ? `–${internship.salary_max.toLocaleString()}` : '+'} {internship.currency}/{internship.salary_period || 'mo'}
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end gap-3">
            {matchScore !== undefined && <MatchScore score={matchScore} variant="circle" size="md" />}
            {onClose && (
              <button onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          {internship.apply_url && (
            <a href={internship.apply_url} target="_blank" rel="noopener noreferrer">
              <Button size="md"><ExternalLink className="w-4 h-4" /> Apply Now</Button>
            </a>
          )}
          <Button variant="secondary" onClick={isSaved ? onUnsave : onSave}>
            {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            {isSaved ? 'Saved' : 'Save'}
          </Button>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 space-y-6">
        {/* AI Explanation */}
        {aiExplanation && (
          <div className="bg-fuchsia-50 border border-fuchsia-100 rounded-xl p-4">
            <p className="text-xs font-semibold text-fuchsia-700 uppercase tracking-wide mb-2">✨ AI Match Insight</p>
            <p className="text-sm text-gray-700">{aiExplanation}</p>
          </div>
        )}

        {/* Score Breakdown */}
        {scoreBreakdown && Object.keys(scoreBreakdown).length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Match Breakdown</h4>
            <div className="space-y-2">
              {Object.entries(scoreBreakdown).map(([k, v]) => (
                <div key={k}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600 capitalize">{k.replace(/_/g, ' ')}</span>
                    <span className="font-semibold text-fuchsia-600">{Math.round(v)}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full">
                    <div className="h-1.5 bg-fuchsia-500 rounded-full transition-all" style={{ width: `${v}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {(matchedSkills.length > 0 || missingSkills.length > 0 || internship.skills.length > 0) && (
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Skills</h4>
            <div className="flex flex-wrap gap-2">
              {matchedSkills.map((s) => <SkillBadge key={s} name={s} variant="matched" />)}
              {missingSkills.map((s) => <SkillBadge key={s} name={s} variant="missing" />)}
              {matchedSkills.length === 0 && missingSkills.length === 0 && internship.skills.map((s) => <SkillBadge key={s} name={s} />)}
            </div>
          </div>
        )}

        {/* Description */}
        {desc && (
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Description</h4>
            <div className="prose prose-sm max-w-none text-gray-700">
              <ReactMarkdown>{showFullDesc ? desc : shortDesc + (desc.length > 500 ? '...' : '')}</ReactMarkdown>
            </div>
            {desc.length > 500 && (
              <button
                onClick={() => setShowFullDesc(!showFullDesc)}
                className="mt-2 text-fuchsia-600 text-sm font-medium flex items-center gap-1 hover:text-fuchsia-700"
              >
                {showFullDesc ? <><ChevronUp className="w-4 h-4" /> Show less</> : <><ChevronDown className="w-4 h-4" /> Show more</>}
              </button>
            )}
          </div>
        )}

        {/* Responsibilities */}
        {internship.responsibilities && internship.responsibilities.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Responsibilities</h4>
            <ul className="space-y-1.5">
              {internship.responsibilities.map((r, i) => (
                <li key={i} className="text-sm text-gray-700 flex gap-2"><span className="text-fuchsia-500 mt-0.5">•</span>{r}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Qualifications */}
        {internship.qualifications && internship.qualifications.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Qualifications</h4>
            <ul className="space-y-1.5">
              {internship.qualifications.map((q, i) => (
                <li key={i} className="text-sm text-gray-700 flex gap-2"><span className="text-fuchsia-500 mt-0.5">•</span>{q}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default InternshipDetailPanel;
