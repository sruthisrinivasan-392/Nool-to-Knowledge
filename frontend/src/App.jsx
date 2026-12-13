
import { useState, useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  Navigate
} from 'react-router-dom'

import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from './firebase'

import './App.css'

import GeneralPreparation from './pages/GeneralPreparation'
import Login from './pages/Login'
import Signup from './pages/Signup'
import DailyTest from './pages/DailyTest'
import WeeklyMockTest from './pages/WeeklyMockTest'

import Aptitude from './pages/Aptitude'
import LogicalReasoning from './pages/LogicalReasoning'
import LogicalReasoningLesson from './pages/LogicalReasoningLesson'
import VerbalAbility from './pages/VerbalAbility'
import VerbalAbilityLesson from './pages/VerbalAbilityLesson'
import CProgramming from './pages/CProgramming'
import CBasic from './pages/CBasic'
import CBasicLesson from './pages/CBasicLesson'
import CBasicAssessment from './pages/CBasicAssessment'

import NumberSystem from './pages/NumberSystem'
import Simplification from './pages/Simplification'
import Percentage from './pages/Percentage'
import ProfitLoss from './pages/ProfitLoss'
import SimpleInterest from './pages/SimpleInterest'
import CompoundInterest from './pages/CompoundInterest'
import RatioProportion from './pages/RatioProportion'
import Average from './pages/Average'
import TimeAndWork from './pages/TimeAndWork'
import TimeSpeedDistance from './pages/TimeSpeedDistance'
import ProblemsOnAges from './pages/ProblemsOnAges'
import PermutationsCombinations from './pages/PermutationsCombinations'

import HangingMonkey from './components/HangingMonkey'

// Safe localStorage reader
function readStorage(key, fallback = {}) {
  try {
    return JSON.parse(
      localStorage.getItem(key) || JSON.stringify(fallback)
    )
  } catch {
    return fallback
  }
}

// Protected Route
function ProtectedRoute({ children }) {
  const [user, setUser] = useState(null)
  const [checkingAuth, setCheckingAuth] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setCheckingAuth(false)
    })

    return () => unsubscribe()
  }, [])

  if (checkingAuth) {
    return <div className="auth-loading">Checking login...</div>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}

// Home Dashboard
function Home() {
  const navigate = useNavigate()

  const [authUser, setAuthUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [accountOpen, setAccountOpen] = useState(false)
  const [exploreOpen, setExploreOpen] = useState(false)
  const [companyOpen, setCompanyOpen] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState('Aptitude')

  const [lastVisited, setLastVisited] = useState(null)
  const [weeklyActivity, setWeeklyActivity] = useState([])
  const [subjectProgress, setSubjectProgress] = useState({})

  const topics = [
    'Aptitude',
    'Logical Reasoning',
    'Verbal Ability',
    'C Programming',
    'Coding',
    'Technical Subjects'
  ]

  // Courses
  const courses = [
    {
      title: 'Aptitude',
      category: 'QUANTITATIVE SKILLS',
      description: 'Build your problem-solving skills with practice.',
      icon: '🔢',
      className: 'course-aptitude',
      path: '/aptitude'
    },
    {
      title: 'Logical Reasoning',
      category: 'THINKING SKILLS',
      description: 'Improve your analytical and logical thinking.',
      icon: '🧩',
      className: 'course-reasoning',
      path: '/logical-reasoning'
    },
    {
      title: 'Verbal Ability',
      category: 'LANGUAGE SKILLS',
      description: 'Strengthen your English and communication skills.',
      icon: '📚',
      className: 'course-verbal',
      path: '/verbal-ability'
    },
    {
      title: 'C Programming',
      category: 'PROGRAMMING SKILLS',
      description: 'Learn programming concepts from the basics.',
      icon: '💻',
      className: 'course-c',
      path: '/c-programming'
    },
    {
      title: 'Coding',
      category: 'CODING SKILLS',
      description: 'Develop coding and problem-solving abilities.',
      icon: '👨‍💻',
      className: 'course-coding',
      path: null
    },
    {
      title: 'Technical Subjects',
      category: 'CORE TECHNICAL SKILLS',
      description: 'Strengthen your technical subject knowledge.',
      icon: '⚙️',
      className: 'course-technical',
      path: null
    }
  ]

  // Firebase authentication
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAuthUser(user)
      setAuthLoading(false)
    })

    return () => unsubscribe()
  }, [])

  // Read learning activity
  useEffect(() => {
    if (!authUser) {
      setLastVisited(null)
      setWeeklyActivity([])
      return
    }

    const activityKey = `n2k_${authUser.uid}_learning-activity`

    const loadActivity = () => {
      const data = readStorage(activityKey, {
        events: [],
        lastVisited: null
      })

      setLastVisited(data.lastVisited || null)

      const today = new Date()
      const activityDays = []

      for (let i = 6; i >= 0; i--) {
        const date = new Date(today)
        date.setDate(today.getDate() - i)

        const dateKey = date.toISOString().slice(0, 10)

        const dailyEvents = (data.events || []).filter(
          (event) => event.date === dateKey
        )

        const lessonVisits = dailyEvents.filter(
          (event) => event.type === 'lesson_visit'
        ).length

        const sectionVisits = dailyEvents.filter(
          (event) => event.type === 'section_visit'
        ).length

        activityDays.push({
          date: dateKey,
          day: date.toLocaleDateString('en-US', {
            weekday: 'short'
          }),
          count: lessonVisits + sectionVisits,
          lessons: lessonVisits,
          sections: sectionVisits
        })
      }

      setWeeklyActivity(activityDays)
    }

    loadActivity()
    window.addEventListener('focus', loadActivity)

    return () => {
      window.removeEventListener('focus', loadActivity)
    }
  }, [authUser])

  // Subject-wise progress tracking
  useEffect(() => {
    if (!authUser) {
      setSubjectProgress({})
      return
    }

    const uid = authUser.uid

    const aptitudeKey =
      `n2k_${uid}_Nool to Knowledge-aptitude-progress`

    const logicalKey =
      `n2k_${uid}_nool to knowledge-logical-reasoning-progress`

    const verbalKey =
      `n2k_${uid}_nool to knowledge-verbal-ability-progress`

    const cBasicKey =
      `n2k_${uid}_prepai-c-basic-progress`

    const cAssessmentKey =
      `n2k_${uid}_nool to knowledge-c-basic-assessment-passed`

    const aptitudePaths = [
      '/aptitude/number-system',
      '/aptitude/simplification',
      '/aptitude/percentage',
      '/aptitude/profit-loss',
      '/aptitude/simple-interest',
      '/aptitude/compound-interest',
      '/aptitude/ratio-proportion',
      '/aptitude/average',
      '/aptitude/time-and-work',
      '/aptitude/time-speed-distance',
      '/aptitude/problems-on-ages',
      '/aptitude/permutations-combinations'
    ]

    const logicalPaths = [
      '/logical-reasoning/number-series',
      '/logical-reasoning/alphabet-series',
      '/logical-reasoning/coding-decoding',
      '/logical-reasoning/blood-relations',
      '/logical-reasoning/direction-sense',
      '/logical-reasoning/seating-arrangement',
      '/logical-reasoning/ranking-order',
      '/logical-reasoning/analogy',
      '/logical-reasoning/classification',
      '/logical-reasoning/syllogism',
      '/logical-reasoning/statement-conclusion',
      '/logical-reasoning/puzzles'
    ]

    const verbalPaths = [
      '/verbal-ability/vocabulary',
      '/verbal-ability/synonyms',
      '/verbal-ability/antonyms',
      '/verbal-ability/one-word-substitution',
      '/verbal-ability/idioms-phrases',
      '/verbal-ability/sentence-completion',
      '/verbal-ability/error-spotting',
      '/verbal-ability/sentence-improvement',
      '/verbal-ability/para-jumbles',
      '/verbal-ability/reading-comprehension',
      '/verbal-ability/active-passive-voice',
      '/verbal-ability/direct-indirect-speech'
    ]

    const cBasicPaths = [
      '/c-programming/basic/introduction',
      '/c-programming/basic/program-structure',
      '/c-programming/basic/keywords-identifiers',
      '/c-programming/basic/variables-constants',
      '/c-programming/basic/data-types',
      '/c-programming/basic/input-output',
      '/c-programming/basic/operators',
      '/c-programming/basic/type-conversion',
      '/c-programming/basic/conditional-statements',
      '/c-programming/basic/loops'
    ]

    const calculateProgress = (savedProgress, paths) => {
      const exploredTopics = paths.filter((path) => {
        const topicProgress = savedProgress[path]

        return (
          topicProgress?.completed === true ||
          (topicProgress?.visited?.length || 0) > 0
        )
      }).length

      const completedTopics = paths.filter(
        (path) => savedProgress[path]?.completed === true
      ).length

      const percentage = paths.length
        ? Math.round((exploredTopics / paths.length) * 100)
        : 0

      return {
        percentage,
        exploredTopics,
        totalTopics: paths.length,
        completedTopics
      }
    }

    const loadSubjectProgress = () => {
      const aptitudeData = readStorage(aptitudeKey, {})
      const logicalData = readStorage(logicalKey, {})
      const verbalData = readStorage(verbalKey, {})
      const cBasicData = readStorage(cBasicKey, {})

      const aptitudeProgress = calculateProgress(
        aptitudeData,
        aptitudePaths
      )

      const logicalProgress = calculateProgress(
        logicalData,
        logicalPaths
      )

      const verbalProgress = calculateProgress(
        verbalData,
        verbalPaths
      )

      const cBasicProgress = calculateProgress(
        cBasicData,
        cBasicPaths
      )

      const assessmentPassed =
        localStorage.getItem(cAssessmentKey) === 'true' ||
        localStorage.getItem(
          'nool to knowledge-c-basic-assessment-passed'
        ) === 'true'

      setSubjectProgress({
        Aptitude: aptitudeProgress,
        'Logical Reasoning': logicalProgress,
        'Verbal Ability': verbalProgress,
        'C Programming': {
          ...cBasicProgress,
          level: 'Basic',
          assessmentPassed
        }
      })
    }

    loadSubjectProgress()

    window.addEventListener('focus', loadSubjectProgress)

    return () => {
      window.removeEventListener('focus', loadSubjectProgress)
    }
  }, [authUser])

  // Logout
  const handleLogout = async () => {
    try {
      await signOut(auth)
      setAccountOpen(false)
      alert('You have logged out successfully!')
      navigate('/')
    } catch (error) {
      console.error('Logout error:', error)
      alert('Unable to logout. Please try again.')
    }
  }

  // Resume last visited lesson
  const handleStartAgain = () => {
    if (lastVisited?.path) {
      navigate(lastVisited.path)
    } else {
      navigate('/general')
    }
  }

  // Open Daily Test for the selected subject
  const handleStartDailyTest = () => {
    navigate(
      `/daily-test?subject=${encodeURIComponent(selectedTopic)}`
    )
  }

  const maxActivity = Math.max(
    1,
    ...weeklyActivity.map((day) => day.count)
  )

  const totalLessons = weeklyActivity.reduce(
    (total, day) => total + day.lessons,
    0
  )

  const totalSections = weeklyActivity.reduce(
    (total, day) => total + day.sections,
    0
  )

  return (
    <div className="dashboard-page">

      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">

        <div className="dashboard-brand">
          <div className="brand-icon">N</div>
          <div>
            <h2>Nool to</h2>
            <span>Knowledge</span>
          </div>
        </div>

        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-menu">
          <a href="#dashboard" className="sidebar-link active">
            <span>▦</span> Dashboard
          </a>

          <button
            type="button"
            className={`sidebar-link sidebar-explore-toggle ${
              exploreOpen ? 'active' : ''
            }`}
            onClick={() => setExploreOpen((open) => !open)}
            aria-expanded={exploreOpen}
            aria-controls="sidebar-explore-submenu"
          >
            <span className="sidebar-icon">▣</span>
            <span className="sidebar-link-label">Explore Courses</span>
            <span className="sidebar-chevron" aria-hidden="true">
              {exploreOpen ? '⌃' : '⌄'}
            </span>
          </button>

          {exploreOpen && (
            <div
              className="sidebar-submenu"
              id="sidebar-explore-submenu"
            >
              <button
                type="button"
                className="sidebar-sub-link"
                onClick={() => {
                  setExploreOpen(false)
                  navigate('/general')
                }}
              >
                <span>📘</span>
                <span>General Preparation</span>
              </button>

              <button
                type="button"
                className="sidebar-sub-link"
                onClick={() => {
                  setExploreOpen(false)
                  setCompanyOpen(true)
                }}
              >
                <span>🏢</span>
                <span>Company-Based Preparation</span>
              </button>
            </div>
          )}

          <a href="#daily-tests" className="sidebar-link">
            <span>◷</span> Daily Tests
          </a>

          <a href="#weekly-tests" className="sidebar-link">
            <span>▤</span> Weekly Mock Tests
          </a>

          <a href="#performance" className="sidebar-link">
            <span>◉</span> Performance
          </a>

          <a href="#schedule" className="sidebar-link">
            <span>▦</span> Schedule
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <span>✦</span>
            <h4>Keep learning!</h4>
            <p>Small steps every day lead to big achievements.</p>
          </div>

          <button
            className="sidebar-settings"
            onClick={() => alert('Settings will be available soon.')}
          >
            ⚙ Settings
          </button>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <div className="dashboard-main">

        {/* TOP NAVIGATION */}
        <header className="dashboard-topbar">

          <div>
            <p className="topbar-date">YOUR LEARNING SPACE</p>
            <h3>Dashboard</h3>
          </div>

          <div className="topbar-actions">

            <button
              className="notification-button"
              onClick={() => alert('No new notifications.')}
              aria-label="Notifications"
            >
              ♧
            </button>

            {!authLoading && (
              authUser ? (
                <div className="account-container">

                  <button
                    className="account-btn dashboard-account-btn"
                    onClick={() => setAccountOpen(!accountOpen)}
                  >
                    <span className="account-avatar">
                      {(authUser.displayName || authUser.email || 'U')
                        .charAt(0).toUpperCase()}
                    </span>
                    <span>Account ▾</span>
                  </button>

                  <HangingMonkey />

                  {accountOpen && (
                    <div className="account-dropdown">
                      <h3>My Account</h3>

                      <p className="account-label">Email Address</p>
                      <p className="account-value">
                        {authUser.email || 'Not available'}
                      </p>

                      <p className="account-label">User ID</p>
                      <p className="account-value user-id">
                        {authUser.uid}
                      </p>

                      <button
                        className="logout-btn"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>
                    </div>
                  )}

                </div>
              ) : (
                <button
                  className="dashboard-login-btn"
                  onClick={() => navigate('/login')}
                >
                  Login
                </button>
              )
            )}

          </div>
        </header>

        <main className="dashboard-content" id="dashboard">

          {/* WELCOME BANNER */}
          <section className="welcome-banner">

            <div className="welcome-text">
              <span className="welcome-small">WELCOME BACK</span>

              <h1>
                It's good to see you back,
                <br />
                <span>{authUser?.displayName || 'Buddy'}!</span>
              </h1>

              <p>
                Ready to learn something new today?
                Let's make your placement preparation count.
              </p>
            </div>

            <div className="welcome-decorations" aria-hidden="true">
              <div className="decor-circle"></div>
              <div className="decor-book">📖</div>
              <div className="decor-cat">🐈</div>
              <div className="decor-tree">🌳</div>
              <div className="decor-note note-one">♪</div>
              <div className="decor-note note-two">♫</div>
              <div className="decor-star star-one">✦</div>
              <div className="decor-star star-two">✧</div>
            </div>

          </section>

          {/* COURSES */}
          <section className="dashboard-section" id="courses">

            <div className="section-heading">
              <div>
                <h2>Ongoing Classes</h2>
                <p>Pick a subject and continue learning</p>
              </div>
            </div>

            <div className="course-carousel">
              {courses.every(
                (course) =>
                  (subjectProgress[course.title]?.exploredTopics || 0) === 0
              ) && (
                <div className="no-ongoing-courses">
                  <h3>No ongoing classes yet!</h3>
                  <p>
                    Explore Courses and start learning to see your courses here.
                  </p>
                </div>
              )}

              {courses
                .filter(
                  (course) =>
                    (subjectProgress[course.title]?.exploredTopics || 0) > 0
                )
                .map((course) => (
                  <article
                    className={`course-card ${course.className}`}
                    key={course.title}
                  >
                    <div className="course-icon">{course.icon}</div>

                    <span className="course-category">
                      {course.category}
                    </span>

                    <h3>{course.title}</h3>

                    <p>{course.description}</p>

                    <div className="course-progress">
                      <div>
                        <span>Explore subject</span>
                        <span>→</span>
                      </div>

                      <div className="progress-track">
                        <div
                          style={{
                            width: `${subjectProgress[course.title]?.percentage || 0}%`
                          }}
                        ></div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if (course.path) {
                          navigate(course.path)
                        } else {
                          alert(`${course.title} will be available soon.`)
                        }
                      }}
                    >
                      {course.path ? 'Open Course →' : 'Coming Soon'}
                    </button>
                  </article>
                ))}
            </div>
          </section>

          {/* DAILY AND WEEKLY TESTS */}
          <section className="dashboard-section deadline-section">

            <div className="section-heading">
              <div>
                <h2>Deadlines & Practice</h2>
                <p>Stay consistent with your preparation</p>
              </div>
            </div>

            <div className="deadline-grid">

              <article className="deadline-card daily-card" id="daily-tests">
                <div className="deadline-icon">⏱️</div>
                <span className="deadline-tag">DAILY PRACTICE</span>
                <h3>Daily Test</h3>
                <p>Test your knowledge with a topic of your choice.</p>

                <label htmlFor="daily-topic">Choose a topic</label>

                <select
                  id="daily-topic"
                  value={selectedTopic}
                  onChange={(event) => setSelectedTopic(event.target.value)}
                >
                  {topics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>

                <button onClick={handleStartDailyTest}>
                  Start Daily Test →
                </button>
              </article>

              <article className="deadline-card weekly-card" id="weekly-tests">
                <div className="deadline-icon">🏆</div>
                <span className="deadline-tag">WEEKLY CHALLENGE</span>
                <h3>Weekly Mock Test</h3>
                <p>
                  Prepare for placement assessments with a complete mock test.
                </p>

                <div className="weekly-info">
                  <span>📅</span>
                  <div>
                    <strong>Weekly assessment</strong>
                    <small>Practice all your learned subjects</small>
                  </div>
                </div>

                <button onClick={() => navigate('/weekly-mock-test')}>
                  View Mock Test →
                </button>
              </article>

            </div>
          </section>

          {/* ACTIVITY AND PERFORMANCE */}
          <section className="dashboard-section insights-grid">

            {/* WEEKLY ACTIVITY */}
            <article className="insight-card" id="performance">

              <div className="section-heading">
                <div>
                  <h2>Weekly Activity</h2>
                  <p>Your actual learning activity</p>
                </div>
                <span className="insight-icon">📈</span>
              </div>

              <div className="activity-summary">
                <div>
                  <strong>{totalLessons}</strong>
                  <span>Lesson visits</span>
                </div>

                <div>
                  <strong>{totalSections}</strong>
                  <span>Sections explored</span>
                </div>
              </div>

              <div className="activity-chart">

                {weeklyActivity.map((day) => {
                  const height = day.count > 0
                    ? Math.max(8, (day.count / maxActivity) * 100)
                    : 0

                  return (
                    <div className="activity-day" key={day.date}>
                      <div className="activity-bar-area">
                        <div
                          className="activity-bar"
                          style={{ height: `${height}%` }}
                          title={`${day.count} learning activities`}
                        ></div>
                      </div>

                      <span>{day.day}</span>
                    </div>
                  )
                })}

              </div>

              <p className="demo-note">
                Activity is calculated from your recorded lesson visits
                and newly explored sections on this device.
              </p>

              {totalLessons === 0 && totalSections === 0 && (
                <p className="empty-activity">
                  Your learning activity will appear here once you start
                  exploring lessons.
                </p>
              )}

            </article>

            {/* PERFORMANCE BREAKDOWN */}
            <article className="insight-card breakdown-card">

              <div className="section-heading">
                <div>
                  <h2>Performance Breakdown</h2>
                  <p>Subject-wise learning progress</p>
                </div>
                <span className="insight-icon">🎯</span>
              </div>

              <div className="breakdown-list">

                {[
                  'Aptitude',
                  'Logical Reasoning',
                  'Verbal Ability',
                  'C Programming',
                  'Coding',
                  'Technical Subjects'
                ].map((name) => {
                  const progress = subjectProgress[name]
                  const percentage = progress?.percentage || 0

                  return (
                    <div className="breakdown-item" key={name}>

                      <div>
                        <span>{name}</span>

                        <strong>
                          {progress
                            ? `${percentage}%`
                            : 'Not started'}
                        </strong>
                      </div>

                      <div className="progress-track">
                        <div
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>

                      {progress && (
                        <small>
                          {progress.exploredTopics} of {progress.totalTopics} topics explored
                          {' · '}
                          {progress.completedTopics} completed
                        </small>
                      )}

                      {name === 'C Programming' && progress && (
                        <small>
                          Basic Level
                          {' · '}
                          Assessment: {progress.assessmentPassed ? 'Passed' : 'Not passed'}
                        </small>
                      )}

                    </div>
                  )
                })}

              </div>

              <p className="demo-note">
                Progress is calculated from your saved learning activity.
                Explore more topics to increase your subject progress.
              </p>

            </article>
          </section>

          {/* SCHEDULE */}
          <section className="dashboard-section schedule-section" id="schedule">

            <div className="section-heading">
              <div>
                <h2>My Schedule</h2>
                <p>Continue from where you stopped</p>
              </div>
            </div>

            <div className="schedule-card">

              <div className="schedule-date">
                <strong>↗</strong>
                <span>RESUME</span>
              </div>

              <div className="schedule-details">

                {lastVisited ? (
                  <>
                    <span className="last-visited-label">
                      LAST VISITED LESSON
                    </span>

                    <h3>{lastVisited.title}</h3>

                    <p>
                      {lastVisited.subject}
                      {' · '}
                      Last studied: {lastVisited.date}
                    </p>
                  </>
                ) : (
                  <>
                    <h3>Start your learning journey</h3>

                    <p>
                      Your last visited lesson will appear here
                      after you begin studying.
                    </p>
                  </>
                )}

              </div>

              <button onClick={handleStartAgain}>
                {lastVisited ? 'Start Again →' : 'Explore Courses →'}
              </button>

            </div>
          </section>

          <footer className="dashboard-footer">
            <p>Made for your learning journey.</p>
            <span>Nool to Knowledge © 2026</span>
          </footer>

        </main>
      </div>

      {/* COMPANY PREPARATION POPUP */}
      {companyOpen && (
        <div
          className="company-modal-overlay"
          onClick={() => setCompanyOpen(false)}
        >
          <div
            className="company-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="company-modal-close"
              onClick={() => setCompanyOpen(false)}
              aria-label="Close"
            >
              ×
            </button>

            <div className="company-modal-icon">🏢</div>

            <h2>Company-Based Preparation</h2>

            <p>
              Personalized preparation using company job descriptions,
              resume analysis, important skills and interview practice
              is coming soon.
            </p>

            <span className="coming-soon-label">COMING SOON</span>

            <button onClick={() => setCompanyOpen(false)}>
              Okay
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* DAILY TEST */}
        <Route
          path="/daily-test"
          element={
            <ProtectedRoute>
              <DailyTest />
            </ProtectedRoute>
          }
        />

        {/* WEEKLY MOCK TEST */}
        <Route
          path="/weekly-mock-test"
          element={
            <ProtectedRoute>
              <WeeklyMockTest />
            </ProtectedRoute>
          }
        />

        <Route
          path="/general"
          element={
            <ProtectedRoute>
              <GeneralPreparation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude"
          element={
            <ProtectedRoute>
              <Aptitude />
            </ProtectedRoute>
          }
        />

        <Route
          path="/logical-reasoning"
          element={
            <ProtectedRoute>
              <LogicalReasoning />
            </ProtectedRoute>
          }
        />

        <Route
          path="/logical-reasoning/:topicSlug"
          element={
            <ProtectedRoute>
              <LogicalReasoningLesson />
            </ProtectedRoute>
          }
        />

        <Route
          path="/verbal-ability"
          element={
            <ProtectedRoute>
              <VerbalAbility />
            </ProtectedRoute>
          }
        />

        <Route
          path="/verbal-ability/:topicSlug"
          element={
            <ProtectedRoute>
              <VerbalAbilityLesson />
            </ProtectedRoute>
          }
        />

        <Route
          path="/c-programming"
          element={
            <ProtectedRoute>
              <CProgramming />
            </ProtectedRoute>
          }
        />

        <Route
          path="/c-programming/basic"
          element={
            <ProtectedRoute>
              <CBasic />
            </ProtectedRoute>
          }
        />

        <Route
          path="/c-programming/basic/assessment"
          element={
            <ProtectedRoute>
              <CBasicAssessment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/c-programming/basic/:topicSlug"
          element={
            <ProtectedRoute>
              <CBasicLesson />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude/number-system"
          element={
            <ProtectedRoute>
              <NumberSystem />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude/simplification"
          element={
            <ProtectedRoute>
              <Simplification />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude/percentage"
          element={
            <ProtectedRoute>
              <Percentage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude/profit-loss"
          element={
            <ProtectedRoute>
              <ProfitLoss />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude/simple-interest"
          element={
            <ProtectedRoute>
              <SimpleInterest />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude/compound-interest"
          element={
            <ProtectedRoute>
              <CompoundInterest />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude/ratio-proportion"
          element={
            <ProtectedRoute>
              <RatioProportion />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude/average"
          element={
            <ProtectedRoute>
              <Average />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude/time-and-work"
          element={
            <ProtectedRoute>
              <TimeAndWork />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude/time-speed-distance"
          element={
            <ProtectedRoute>
              <TimeSpeedDistance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude/problems-on-ages"
          element={
            <ProtectedRoute>
              <ProblemsOnAges />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude/permutations-combinations"
          element={
            <ProtectedRoute>
              <PermutationsCombinations />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App
