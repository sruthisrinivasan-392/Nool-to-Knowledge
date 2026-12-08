
import { useNavigate } from 'react-router-dom'
import './GeneralPreparation.css'

function GeneralPreparation() {
  const navigate = useNavigate()

  const subjects = [
    {
      title: 'Aptitude',
      description: 'Numbers, percentages, profit and loss, time and work.',
      icon: '🧮',
      path: '/aptitude',
    },
    {
      title: 'Logical Reasoning',
      description: 'Puzzles, patterns, series and logical problems.',
      icon: '🧠',
      path: '/logical-reasoning',
    },
    {
      title: 'Verbal Ability',
      description: 'Grammar, vocabulary, comprehension and communication.',
      icon: '📚',
      path: '/verbal-ability',
    },
    {
      title: 'C Programming',
      description: 'Learn C from basics, with examples and coding practice.',
      icon: '💻',
      path: '/c-programming',
    },
    {
      title: 'Coding',
      description: 'Practice programming problems and improve problem-solving.',
      icon: '⌨️',
      path: '',
    },
    {
      title: 'Technical Subjects',
      description: 'Digital electronics, DBMS, operating systems and core concepts.',
      icon: '⚙️',
      path: '',
    },
  ]

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h2>Nool to Knowledge</h2>
        <span>General Preparation</span>
      </header>

      <section className="dashboard-welcome">
        <p className="dashboard-tag">YOUR LEARNING JOURNEY STARTS HERE</p>
        <h1>Welcome to General Preparation!</h1>
        <p>
          Choose a subject, learn step by step, practice questions,
          and improve your interview skills.
        </p>
      </section>

      <section className="subject-section">
        <h2>Explore Your Subjects</h2>
        <p>Select a subject to begin learning.</p>

        <div className="subject-grid">
          {subjects.map((subject, index) => (
            <div className="subject-card" key={index}>
              <div className="subject-icon">{subject.icon}</div>
              <h3>{subject.title}</h3>
              <p>{subject.description}</p>

              <button
                onClick={() => {
                  if (subject.path) {
                    navigate(subject.path)
                  }
                }}
                disabled={!subject.path}
              >
                Start Learning →
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default GeneralPreparation
