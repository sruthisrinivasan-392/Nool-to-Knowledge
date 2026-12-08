
import { useNavigate, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '../firebase'
import './LearningLayout.css'

// Default Aptitude topics
const aptitudeTopics = [
  { title: 'Number System', path: '/aptitude/number-system' },
  { title: 'Simplification', path: '/aptitude/simplification' },
  { title: 'Percentage', path: '/aptitude/percentage' },
  { title: 'Profit and Loss', path: '/aptitude/profit-loss' },
  { title: 'Simple Interest', path: '/aptitude/simple-interest' },
  { title: 'Compound Interest', path: '/aptitude/compound-interest' },
  { title: 'Ratio and Proportion', path: '/aptitude/ratio-proportion' },
  { title: 'Average', path: '/aptitude/average' },
  { title: 'Time and Work', path: '/aptitude/time-and-work' },
  { title: 'Time, Speed and Distance', path: '/aptitude/time-speed-distance' },
  { title: 'Problems on Ages', path: '/aptitude/problems-on-ages' },
  { title: 'Permutations and Combinations', path: '/aptitude/permutations-combinations' },
]

// Default lesson sections
const defaultSections = [
  {
    title: 'Introduction',
    id: 'introduction',
    keywords: ['introduction', 'overview', 'meaning']
  },
  {
    title: 'Important Concepts',
    id: 'important-concepts',
    keywords: ['important concepts', 'concepts', 'types']
  },
  {
    title: 'Formulas',
    id: 'formulas',
    keywords: ['formula', 'formulas', 'important formula']
  },
  {
    title: 'Solved Examples',
    id: 'solved-examples',
    keywords: ['solved examples', 'examples']
  },
  {
    title: 'Practice Questions',
    id: 'practice-questions',
    keywords: ['practice questions', 'practice']
  },
]

// Safe localStorage reading
function readStorage(key, fallback = {}) {
  try {
    return JSON.parse(
      localStorage.getItem(key) || JSON.stringify(fallback)
    )
  } catch {
    return fallback
  }
}

// User-specific storage keys
function getUserKey(uid, key) {
  return `n2k_${uid}_${key}`
}

function LearningLayout({
  title,
  children,
  topics = aptitudeTopics,
  subjectName = 'Aptitude',
  progressKey = 'Nool to Knowledge-aptitude-progress',
  pageSections = defaultSections
}) {
  const navigate = useNavigate()
  const location = useLocation()

  const [availableSections, setAvailableSections] = useState([])
  const [progressByTopic, setProgressByTopic] = useState({})
  const [progressReady, setProgressReady] = useState(false)

  // Firebase account state
  const [authUser, setAuthUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [accountOpen, setAccountOpen] = useState(false)

  // Firebase authentication
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAuthUser(user)
      setAuthLoading(false)
    })

    return () => unsubscribe()
  }, [])

  // Load progress for the current user
  useEffect(() => {
    if (!authUser) {
      setProgressByTopic({})
      setProgressReady(false)
      return
    }

    const storageKey = getUserKey(authUser.uid, progressKey)

    let savedProgress = readStorage(storageKey, null)

    // Migrate previous progress if user-specific progress doesn't exist
    if (savedProgress === null) {
      savedProgress = readStorage(progressKey, {})
      localStorage.setItem(storageKey, JSON.stringify(savedProgress))
    }

    setProgressByTopic(savedProgress)
    setProgressReady(true)
  }, [authUser, progressKey])

  // Save progress for the current user
  useEffect(() => {
    if (!authUser || !progressReady) return

    const storageKey = getUserKey(authUser.uid, progressKey)

    localStorage.setItem(
      storageKey,
      JSON.stringify(progressByTopic)
    )
  }, [progressByTopic, progressKey, authUser, progressReady])

  // Record the last visited lesson and daily lesson activity
  useEffect(() => {
    if (!authUser || authLoading) return
    if (!location.pathname || location.pathname === '/') return

    const activityKey = getUserKey(
      authUser.uid,
      'learning-activity'
    )

    const activityData = readStorage(activityKey, {
      events: [],
      lastVisited: null
    })

    const today = new Date().toISOString().slice(0, 10)

    activityData.lastVisited = {
      title,
      subject: subjectName,
      path: location.pathname,
      date: today,
      timestamp: Date.now()
    }

    // Record one lesson visit per day for each lesson
    const alreadyVisited = activityData.events.some(
      (event) =>
        event.type === 'lesson_visit' &&
        event.path === location.pathname &&
        event.date === today
    )

    if (!alreadyVisited) {
      activityData.events.push({
        type: 'lesson_visit',
        title,
        subject: subjectName,
        path: location.pathname,
        date: today,
        timestamp: Date.now()
      })
    }

    localStorage.setItem(
      activityKey,
      JSON.stringify(activityData)
    )
  }, [authUser, authLoading, location.pathname, title, subjectName])

  // Detect lesson sections automatically
  useEffect(() => {
    const content = document.querySelector('.lesson-content')

    if (!content) {
      setAvailableSections([])
      return
    }

    const headings = content.querySelectorAll('h2, h3')
    const foundSections = []

    headings.forEach((heading) => {
      const headingText = heading.textContent.toLowerCase().trim()

      const matchedSection = pageSections.find((section) =>
        section.keywords.some((keyword) =>
          headingText.includes(keyword)
        )
      )

      if (
        matchedSection &&
        !foundSections.some(
          (section) => section.id === matchedSection.id
        )
      ) {
        heading.id = matchedSection.id
        foundSections.push(matchedSection)
      }
    })

    setAvailableSections(foundSections)
  }, [location.pathname, title, children, pageSections])

  // Track sections visited while scrolling - FIXED
  useEffect(() => {
    if (availableSections.length === 0) return
    if (!authUser || !progressReady) return

    const trackProgress = () => {
      const visited = availableSections.filter((section) => {
        const element = document.getElementById(section.id)

        return (
          element &&
          element.getBoundingClientRect().top <
            window.innerHeight * 0.75
        )
      })

      if (visited.length === 0) return

      const oldVisited =
        progressByTopic[location.pathname]?.visited || []

      const newSections = visited.filter(
        (section) => !oldVisited.includes(section.id)
      )

      // Stop if no new section has been visited
      if (newSections.length === 0) return

      const updatedVisited = [
        ...new Set([
          ...oldVisited,
          ...visited.map((section) => section.id)
        ])
      ]

      const completed = availableSections.every((section) =>
        updatedVisited.includes(section.id)
      )

      setProgressByTopic((previous) => ({
        ...previous,
        [location.pathname]: {
          visited: updatedVisited,
          completed
        }
      }))

      // Record newly visited sections
      const activityKey = getUserKey(
        authUser.uid,
        'learning-activity'
      )

      const activityData = readStorage(activityKey, {
        events: [],
        lastVisited: null
      })

      const today = new Date().toISOString().slice(0, 10)

      newSections.forEach((section) => {
        const alreadyRecorded = activityData.events.some(
          (event) =>
            event.type === 'section_visit' &&
            event.path === location.pathname &&
            event.sectionId === section.id
        )

        if (!alreadyRecorded) {
          activityData.events.push({
            type: 'section_visit',
            title,
            subject: subjectName,
            sectionId: section.id,
            sectionTitle: section.title,
            path: location.pathname,
            date: today,
            timestamp: Date.now()
          })
        }
      })

      localStorage.setItem(
        activityKey,
        JSON.stringify(activityData)
      )
    }

    window.addEventListener('scroll', trackProgress)
    trackProgress()

    return () => {
      window.removeEventListener('scroll', trackProgress)
    }
  }, [
    location.pathname,
    availableSections,
    progressByTopic,
    authUser,
    progressReady,
    title,
    subjectName
  ])

  // Calculate lesson progress
  const visitedSections =
    progressByTopic[location.pathname]?.visited || []

  const progressPercentage =
    availableSections.length > 0
      ? Math.min(
          100,
          Math.round(
            (visitedSections.length / availableSections.length) * 100
          )
        )
      : 0

  // Topic navigation
  const currentIndex = topics.findIndex(
    (topic) => topic.path === location.pathname
  )

  const goToPrevious = () => {
    if (currentIndex > 0) {
      navigate(topics[currentIndex - 1].path)
    }
  }

  const goToNext = () => {
    if (currentIndex >= 0 && currentIndex < topics.length - 1) {
      navigate(topics[currentIndex + 1].path)
    }
  }

  // Topic status
  const getTopicStatus = (path) => {
    const progress = progressByTopic[path]

    if (progress?.completed) return 'Completed'
    if (progress?.visited?.length > 0) return 'In Progress'

    return 'Not Started'
  }

  // Logout
  const handleLogout = async () => {
    try {
      await signOut(auth)
      setAccountOpen(false)
      alert('Logged out successfully!')
      navigate('/')
    } catch (error) {
      alert('Logout failed. Please try again.')
      console.error(error)
    }
  }

  return (
    <div className="learning-page">

      {/* Navbar */}
      <header className="learning-navbar">
        <h2 onClick={() => navigate('/')}>Nool to Knowledge</h2>

        <nav>
          <span onClick={() => navigate('/')}>Home</span>
          <span onClick={() => navigate('/#features')}>Features</span>
        </nav>

        {!authLoading && (
          authUser ? (
            <div className="account-container">
              <button
                className="account-btn"
                onClick={() => setAccountOpen(!accountOpen)}
              >
                Account <span>⌄</span>
              </button>

              {accountOpen && (
                <div className="account-dropdown">
                  <h3>My Account</h3>

                  <p className="account-label">Email Address</p>
                  <p className="account-value">
                    {authUser.email}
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
              className="learning-login"
              onClick={() => navigate('/login')}
            >
              Login
            </button>
          )
        )}
      </header>

      <div className="learning-container">

        {/* Left Sidebar */}
        <aside className="topic-sidebar">
          <h3>{subjectName} Topics</h3>

          {topics.map((topic) => {
            const status = getTopicStatus(topic.path)

            return (
              <button
                key={topic.path}
                className={
                  location.pathname === topic.path
                    ? 'topic-link active'
                    : 'topic-link'
                }
                onClick={() => navigate(topic.path)}
              >
                <span>{topic.title}</span>

                <span
                  className={`topic-status ${
                    status === 'Completed'
                      ? 'status-completed'
                      : status === 'In Progress'
                      ? 'status-progress'
                      : 'status-not-started'
                  }`}
                  title={status}
                >
                  {status === 'Completed'
                    ? '✓'
                    : status === 'In Progress'
                    ? '●'
                    : '○'}
                </span>
              </button>
            )
          })}
        </aside>

        {/* Main Lesson Content */}
        <main className="lesson-content">
          <h1>{title}</h1>

          {/* Progress Bar */}
          {availableSections.length > 0 && (
            <div className="lesson-progress">
              <div className="progress-info">
                <span>Lesson Progress</span>
                <span>{progressPercentage}%</span>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>

              <p>
                {visitedSections.length} of {availableSections.length} sections completed
              </p>
            </div>
          )}

          {children}

          {/* Previous and Next */}
          {currentIndex !== -1 && (
            <div className="lesson-navigation">
              <button
                onClick={goToPrevious}
                disabled={currentIndex <= 0}
              >
                ← Previous Topic
              </button>

              <button
                onClick={goToNext}
                disabled={currentIndex === topics.length - 1}
              >
                Next Topic →
              </button>
            </div>
          )}
        </main>

        {/* Right Sidebar */}
        <aside className="lesson-toc">
          <h3>On This Page</h3>

          {availableSections.length > 0 ? (
            availableSections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="toc-link"
              >
                {section.title}
              </a>
            ))
          ) : (
            <p>Section links will appear here.</p>
          )}
        </aside>

      </div>
    </div>
  )
}

export default LearningLayout
