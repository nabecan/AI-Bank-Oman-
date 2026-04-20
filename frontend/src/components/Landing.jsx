const FEATURES = [
  {
    icon: '📊',
    title: 'Career Assessment',
    desc: 'Get a comprehensive analysis of your strengths, opportunities, and personalized career paths.',
  },
  {
    icon: '💬',
    title: 'AI Coaching Sessions',
    desc: 'Chat with your AI coach anytime. Get advice on interviews, salary negotiation, and career moves.',
  },
  {
    icon: '⚡',
    title: '90-Day Action Plans',
    desc: 'Receive concrete, time-bound action steps to advance your career goals immediately.',
  },
  {
    icon: '📝',
    title: 'Resume & CV Review',
    desc: 'Optimize your CV for Omani and Gulf employers with targeted improvement suggestions.',
  },
  {
    icon: '🤝',
    title: 'Interview Preparation',
    desc: 'Practice interview questions and learn how to present yourself confidently and effectively.',
  },
  {
    icon: '🎯',
    title: 'Skills Development',
    desc: 'Identify skill gaps and get a personalized learning roadmap aligned to your goals.',
  },
]

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-9 h-9 bg-[#c9a84c] rounded-xl flex items-center justify-center shadow-sm">
        <span className="text-[#1e3a5f] font-bold text-sm">CP</span>
      </div>
      <span className="font-semibold text-lg">CareerPath AI</span>
    </div>
  )
}

export default function Landing({ onStart }) {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="bg-[#1e3a5f] text-white px-8 py-4 flex items-center justify-between">
        <Logo />
        <button
          onClick={onStart}
          className="bg-[#c9a84c] text-[#1e3a5f] px-5 py-2 rounded-lg font-semibold text-sm hover:bg-[#b8963e] transition-colors"
        >
          Get Started
        </button>
      </nav>

      {/* Hero */}
      <div className="bg-gradient-to-br from-[#1e3a5f] via-[#234878] to-[#1a3060] text-white">
        <div className="max-w-5xl mx-auto px-8 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 text-sm border border-white/20">
            <span className="w-2 h-2 bg-[#c9a84c] rounded-full animate-pulse" />
            Powered by Claude AI · Built for Oman & Gulf Professionals
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight tracking-tight">
            Your Personal
            <br />
            <span className="text-[#c9a84c]">Career Coach</span>
          </h1>

          <p className="text-xl text-blue-200 mb-10 max-w-2xl mx-auto leading-relaxed">
            AI-powered career guidance tailored for professionals in Oman and
            the Gulf region. Get personalized assessments, coaching, and action
            plans — available 24/7.
          </p>

          <button
            onClick={onStart}
            className="bg-[#c9a84c] text-[#1e3a5f] px-10 py-4 rounded-xl font-bold text-lg hover:bg-[#b8963e] transition-all hover:shadow-xl hover:shadow-[#c9a84c]/30 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Start Free Career Assessment →
          </button>
          <p className="mt-4 text-blue-300 text-sm">
            Free · No registration · Instant results
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-8 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-[#1e3a5f] mb-3">
            Everything You Need to Advance Your Career
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Professional coaching tailored to Oman Vision 2040 and the Gulf
            region job market
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#1e3a5f]/20 transition-all"
            >
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-bold text-[#1e3a5f] mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gray-50 py-14">
        <div className="max-w-4xl mx-auto px-8 grid grid-cols-3 gap-8 text-center">
          {[
            { value: '24/7', label: 'Available Anytime' },
            { value: 'Claude AI', label: 'Powered By' },
            { value: 'Oman Focus', label: 'Market Expertise' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-[#1e3a5f] mb-1">
                {s.value}
              </div>
              <div className="text-gray-500 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#1e3a5f] text-white py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Accelerate Your Career?
        </h2>
        <p className="text-blue-200 mb-8 max-w-md mx-auto">
          Join professionals across Oman advancing their careers with
          AI-powered coaching
        </p>
        <button
          onClick={onStart}
          className="bg-[#c9a84c] text-[#1e3a5f] px-10 py-4 rounded-xl font-bold text-lg hover:bg-[#b8963e] transition-colors"
        >
          Begin Free Assessment
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-[#0f1e33] text-blue-300 py-6 text-center text-sm">
        <p>CareerPath AI · Powered by Claude · Built for Oman & Gulf Professionals</p>
      </footer>
    </div>
  )
}
