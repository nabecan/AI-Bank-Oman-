import { useState } from 'react'

const INDUSTRIES = [
  'Banking & Finance',
  'Government & Public Sector',
  'Oil & Gas',
  'Technology & IT',
  'Healthcare',
  'Education',
  'Real Estate',
  'Retail & Commerce',
  'Tourism & Hospitality',
  'Construction & Engineering',
  'Telecommunications',
  'Other',
]

const EDUCATION_LEVELS = [
  'High School / Secondary',
  'Diploma',
  "Bachelor's Degree",
  "Master's Degree",
  'MBA',
  'PhD / Doctorate',
  'Professional Certification',
]

const COMMON_SKILLS = [
  'Leadership',
  'Project Management',
  'Financial Analysis',
  'Data Analysis',
  'Communication',
  'Excel / Spreadsheets',
  'Customer Service',
  'Sales',
  'Arabic',
  'English',
  'Risk Management',
  'Accounting',
  'Digital Marketing',
  'Programming',
  'Strategic Planning',
  'Negotiation',
  'Team Management',
  'Problem Solving',
]

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 bg-[#c9a84c] rounded-xl flex items-center justify-center">
        <span className="text-[#1e3a5f] font-bold text-xs">CP</span>
      </div>
      <span className="font-semibold">CareerPath AI</span>
    </div>
  )
}

function Field({ label, required, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  )
}

const inputCls =
  'w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/40 focus:border-[#1e3a5f] transition-colors bg-white'

export default function Assessment({ onComplete, onSkip }) {
  const [loading, setLoading] = useState(false)
  const [assessment, setAssessment] = useState(null)
  const [form, setForm] = useState({
    name: '',
    current_role: '',
    years_experience: 1,
    industry: '',
    education: '',
    goals: '',
    challenges: '',
    skills: [],
  })

  const update = (key, val) => setForm((p) => ({ ...p, [key]: val }))

  const toggleSkill = (skill) =>
    setForm((p) => ({
      ...p,
      skills: p.skills.includes(skill)
        ? p.skills.filter((s) => s !== skill)
        : [...p.skills, skill],
    }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('http://localhost:8000/api/assess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Assessment failed')
      const data = await res.json()
      setAssessment(data.assessment)
    } catch (err) {
      console.error(err)
      alert('Failed to generate assessment. Please check the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  if (assessment) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-[#1e3a5f] text-white px-8 py-4 flex items-center justify-between">
          <Logo />
        </header>

        <div className="max-w-3xl mx-auto px-6 py-10">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8e] text-white px-8 py-6">
              <div className="flex items-center gap-3 mb-1">
                <div className="w-10 h-10 bg-[#c9a84c] rounded-xl flex items-center justify-center">
                  <span className="text-[#1e3a5f] font-bold">✓</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold">Your Career Assessment</h2>
                  <p className="text-blue-200 text-sm">
                    Personalized for {form.name} · {form.current_role}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-8 py-6">
              <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
                {assessment}
              </div>

              <div className="mt-8 flex gap-3">
                <button
                  onClick={() => onComplete(form, assessment)}
                  className="flex-1 bg-[#1e3a5f] text-white py-3 rounded-xl font-semibold hover:bg-[#2d5a8e] transition-colors"
                >
                  Start Coaching Session →
                </button>
                <button
                  onClick={() => setAssessment(null)}
                  className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors text-sm"
                >
                  Redo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-[#1e3a5f] text-white px-8 py-4 flex items-center justify-between">
        <Logo />
        <button
          onClick={onSkip}
          className="text-blue-200 hover:text-white text-sm transition-colors"
        >
          Skip → Go to Chat
        </button>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1e3a5f] mb-2">
            Career Assessment
          </h1>
          <p className="text-gray-500">
            Tell us about yourself to get personalized career guidance
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-5"
        >
          {/* Personal Info */}
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Full Name" required>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                placeholder="Your full name"
                className={inputCls}
              />
            </Field>
            <Field label="Current Job Title" required>
              <input
                type="text"
                required
                value={form.current_role}
                onChange={(e) => update('current_role', e.target.value)}
                placeholder="e.g. Senior Bank Officer"
                className={inputCls}
              />
            </Field>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Industry" required>
              <select
                required
                value={form.industry}
                onChange={(e) => update('industry', e.target.value)}
                className={inputCls}
              >
                <option value="">Select industry…</option>
                {INDUSTRIES.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Years of Experience">
              <input
                type="number"
                min="0"
                max="50"
                value={form.years_experience}
                onChange={(e) =>
                  update('years_experience', parseInt(e.target.value) || 0)
                }
                className={inputCls}
              />
            </Field>
          </div>

          <Field label="Highest Education Level">
            <select
              value={form.education}
              onChange={(e) => update('education', e.target.value)}
              className={inputCls}
            >
              <option value="">Select education…</option>
              {EDUCATION_LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </Field>

          {/* Skills */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Key Skills{' '}
              <span className="text-gray-400 font-normal">(select all that apply)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {COMMON_SKILLS.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    form.skills.includes(skill)
                      ? 'bg-[#1e3a5f] text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>

          {/* Goals */}
          <Field label="Career Goals" required>
            <textarea
              required
              value={form.goals}
              onChange={(e) => update('goals', e.target.value)}
              placeholder="What do you want to achieve? (e.g., become a branch manager, transition to fintech, start my own business…)"
              rows={3}
              className={`${inputCls} resize-none`}
            />
          </Field>

          {/* Challenges */}
          <Field label="Current Challenges">
            <textarea
              value={form.challenges}
              onChange={(e) => update('challenges', e.target.value)}
              placeholder="What obstacles are you facing? (e.g., limited opportunities, skill gaps, work-life balance…)"
              rows={3}
              className={`${inputCls} resize-none`}
            />
          </Field>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1e3a5f] text-white py-3.5 rounded-xl font-semibold hover:bg-[#2d5a8e] disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Analyzing your profile with Claude AI…
              </>
            ) : (
              'Generate My Career Assessment →'
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
