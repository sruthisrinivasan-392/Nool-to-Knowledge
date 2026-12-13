
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import companyQuestionBank from '../data/companyQuestionBank'
import './WeeklyMockTest.css'

const companies = [
  'Zoho',
  'TCS',
  'Infosys',
  'Wipro',
  'Accenture',
  'Cognizant'
]

const topics = [
  'Aptitude',
  'Logical Reasoning',
  'Verbal Ability',
  'C Programming',
  'Coding',
  'Technical Subjects'
]

const TEST_DURATION = 30 * 60

function WeeklyMockTest() {
  const navigate = useNavigate()

  const [company, setCompany] = useState('')
  const [topic, setTopic] = useState('')
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [started, setStarted] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION)

  // Countdown timer and automatic submission
  useEffect(() => {
    if (!started || submitted) return

    if (timeLeft <= 0) {
      setSubmitted(true)
      return
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => Math.max(prev - 1, 0))
    }, 1000)

    return () => clearInterval(timer)
  }, [started, submitted, timeLeft])

  // Convert seconds into MM:SS
  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60)
    const seconds = timeLeft % 60

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }

  const startTest = () => {
    const filteredQuestions = (companyQuestionBank[company] || [])
      .filter(question => question.topic === topic)

    if (filteredQuestions.length === 0) {
      alert('Questions for this topic will be added soon!')
      return
    }

    setQuestions(filteredQuestions)
    setAnswers({})
    setSubmitted(false)
    setTimeLeft(TEST_DURATION)
    setStarted(true)
  }

  const selectAnswer = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const submitTest = () => {
    if (Object.keys(answers).length < questions.length) {
      const confirmSubmit = window.confirm(
        'You have unanswered questions. Do you want to submit?'
      )

      if (!confirmSubmit) return
    }

    setSubmitted(true)
  }

  // Score calculation
  const score = questions.filter(
    question => answers[question.id] === question.correctAnswer
  ).length

  const attempted = Object.keys(answers).length
  const unanswered = questions.length - attempted
  const incorrect = attempted - score

  const percentage = questions.length
    ? Math.round((score / questions.length) * 100)
    : 0

  const resetTest = () => {
    setStarted(false)
    setSubmitted(false)
    setCompany('')
    setTopic('')
    setQuestions([])
    setAnswers({})
    setTimeLeft(TEST_DURATION)
  }

  return (
    <div className="weekly-page">
      <div className="weekly-header">
        <button className="weekly-back" onClick={() => navigate('/')}>
          ← Dashboard
        </button>

        <h1>Weekly Mock Test</h1>
        <p>Practice company-based placement questions and test your skills.</p>
      </div>

      {!started && (
        <div className="weekly-selection">
          <h2>Company Questions</h2>
          <p>Select a company and choose a topic to begin.</p>

          <label>Select Company</label>

          <div className="company-grid">
            {companies.map(item => (
              <button
                key={item}
                className={`company-card ${company === item ? 'selected' : ''}`}
                onClick={() => setCompany(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <label htmlFor="weekly-topic">Choose a topic</label>

          <select
            id="weekly-topic"
            value={topic}
            onChange={event => setTopic(event.target.value)}
          >
            <option value="">Choose a topic</option>

            {topics.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <button
            className="weekly-start"
            onClick={startTest}
            disabled={!company || !topic}
          >
            Start Test →
          </button>
        </div>
      )}

      {started && (
        <div className="weekly-test-container">

          <div className="weekly-test-heading">
            <h2>{company} – {topic}</h2>
            <p>{questions.length} questions</p>
          </div>

          {!submitted && (
            <div className="weekly-timer">
              <span>Time Remaining</span>
              <h2 className={timeLeft <= 300 ? 'timer-warning' : ''}>
                {formatTime()}
              </h2>
              {timeLeft <= 300 && (
                <p>Hurry up! Less than 5 minutes remaining.</p>
              )}
            </div>
          )}

          {submitted && (
            <div className="weekly-timer">
              <span>Test Status</span>
              <h2>Submitted</h2>
            </div>
          )}

          {questions.map((question, index) => (
            <div className="weekly-question" key={question.id}>
              <h3>
                {index + 1}. {question.question}
              </h3>

              <div className="weekly-options">
                {question.options.map(option => (
                  <label
                    key={option}
                    className={`weekly-option ${
                      answers[question.id] === option ? 'chosen' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={option}
                      checked={answers[question.id] === option}
                      disabled={submitted}
                      onChange={() => selectAnswer(question.id, option)}
                    />

                    {option}
                  </label>
                ))}
              </div>

              {submitted && (
                <div className="weekly-explanation">
                  <p>
                    <strong>Correct Answer:</strong>{' '}
                    {question.correctAnswer}
                  </p>

                  <p>
                    <strong>Explanation:</strong>{' '}
                    {question.explanation}
                  </p>

                  <p>
                    <strong>Your Answer:</strong>{' '}
                    {answers[question.id] || 'Not answered'}
                  </p>
                </div>
              )}
            </div>
          ))}

          {!submitted ? (
            <button
              className="weekly-submit"
              onClick={submitTest}
            >
              Submit Test
            </button>
          ) : (
            <div className="weekly-result">
              <h2>Test Completed!</h2>

              <h3>{score} / {questions.length}</h3>

              <p>Your Score: {percentage}%</p>

              <div className="weekly-performance">
                <div>
                  <h3>{score}</h3>
                  <p>Correct Answers</p>
                </div>

                <div>
                  <h3>{incorrect}</h3>
                  <p>Incorrect Answers</p>
                </div>

                <div>
                  <h3>{unanswered}</h3>
                  <p>Unanswered</p>
                </div>
              </div>

              <p>
                Company: <strong>{company}</strong>
              </p>

              <p>
                Topic: <strong>{topic}</strong>
              </p>

              <button
                className="weekly-start"
                onClick={resetTest}
              >
                Try Another Test
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default WeeklyMockTest
