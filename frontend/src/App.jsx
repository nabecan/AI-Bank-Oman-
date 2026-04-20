import { useState } from 'react'
import Landing from './components/Landing'
import Assessment from './components/Assessment'
import Chat from './components/Chat'

export default function App() {
  const [view, setView] = useState('landing')
  const [profile, setProfile] = useState(null)
  const [assessment, setAssessment] = useState(null)

  const handleAssessmentComplete = (profileData, assessmentText) => {
    setProfile(profileData)
    setAssessment(assessmentText)
    setView('chat')
  }

  const handleReset = () => {
    setProfile(null)
    setAssessment(null)
    setView('landing')
  }

  return (
    <>
      {view === 'landing' && (
        <Landing onStart={() => setView('assessment')} />
      )}
      {view === 'assessment' && (
        <Assessment
          onComplete={handleAssessmentComplete}
          onSkip={() => setView('chat')}
        />
      )}
      {view === 'chat' && (
        <Chat
          profile={profile}
          assessment={assessment}
          onReset={handleReset}
        />
      )}
    </>
  )
}
