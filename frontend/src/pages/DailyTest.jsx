
import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from 'firebase/firestore'

import { auth, db } from '../firebase'
import dailyQuestionBank from '../data/dailyQuestionBank'

const SUBJECTS = [
  'Aptitude',
  'Logical Reasoning',
  'Verbal Ability',
  'C Programming',
  'Coding',
  'Technical Subjects'
]

const TEST_DURATION = 20 * 60

function getTodayKey() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  return `${String(minutes).padStart(2, '0')}:${String(
    remainingSeconds
  ).padStart(2, '0')}`
}

function DailyTest() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const requestedSubject = searchParams.get('subject')
  const subject = SUBJECTS.includes(requestedSubject)
    ? requestedSubject
    : 'Aptitude'

  const todayKey = getTodayKey()

  const testId = `${todayKey}_${subject
    .toLowerCase()
    .replace(/\s+/g, '_')}`

  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION)
  const [startedAt, setStartedAt] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(null)

  // Load today's saved test or create one from our local question bank.
  useEffect(() => {
    let cancelled = false

    async function loadTest() {
      const user = auth.currentUser

      if (!user) {
        setError('Please log in to take your Daily Test.')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError('')

        const testRef = doc(
          db,
          'users',
          user.uid,
          'dailyTests',
          testId
        )

        const savedTest = await getDoc(testRef)

        if (cancelled) return

        if (savedTest.exists()) {
          const data = savedTest.data()

          if (
            !Array.isArray(data.questions) ||
            data.questions.length !== 20
          ) {
            throw new Error(
              'The saved test does not contain exactly 20 questions.'
            )
          }

          const savedAnswers = data.answers || {}
          const isCompleted =
            data.status === 'completed' || data.submitted === true

          let savedStartTime = data.startedAt

          // Support older saved tests that only stored timeLeft.
          if (typeof savedStartTime !== 'number') {
            const remaining =
              typeof data.timeLeft === 'number'
                ? data.timeLeft
                : TEST_DURATION

            savedStartTime =
              Date.now() - (TEST_DURATION - remaining) * 1000
          }

          const elapsed = Math.floor(
            (Date.now() - savedStartTime) / 1000
          )

          const remainingTime = Math.max(
            0,
            TEST_DURATION - elapsed
          )

          setQuestions(data.questions)
          setAnswers(savedAnswers)
          setStartedAt(savedStartTime)
          setTimeLeft(isCompleted ? 0 : remainingTime)
          setSubmitted(isCompleted)
          setScore(
            isCompleted
              ? (data.score ?? data.correctAnswers ?? 0)
              : null
          )

          setLoading(false)
          return
        }

        const subjectQuestions = dailyQuestionBank[subject]

        if (
          !Array.isArray(subjectQuestions) ||
          subjectQuestions.length !== 20
        ) {
          throw new Error(
            `The question bank for ${subject} must contain exactly 20 questions.`
          )
        }

        const validQuestions = subjectQuestions.every(
          (question) =>
            question.id &&
            question.question &&
            Array.isArray(question.options) &&
            question.options.length === 4 &&
            question.correctAnswer !== undefined &&
            question.explanation
        )

        if (!validQuestions) {
          throw new Error(
            'Some questions in the question bank have an invalid format.'
          )
        }

        const startTime = Date.now()

        await setDoc(testRef, {
          subject,
          date: todayKey,
          questions: subjectQuestions,
          answers: {},
          status: 'in_progress',
          startedAt: startTime,
          timeLeft: TEST_DURATION,
          createdAt: serverTimestamp()
        })

        if (cancelled) return

        setQuestions(subjectQuestions)
        setAnswers({})
        setStartedAt(startTime)
        setTimeLeft(TEST_DURATION)
        setSubmitted(false)
        setScore(null)
      } catch (err) {
        console.error('Daily Test error:', err)

        if (!cancelled) {
          setError(
            err.message ||
              'Unable to load your Daily Test. Please try again.'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadTest()

    return () => {
      cancelled = true
    }
  }, [subject, testId, todayKey])

  // Countdown based on the original start time.
  // This keeps the timer accurate after a page refresh.
  useEffect(() => {
    if (
      loading ||
      submitted ||
      !startedAt ||
      questions.length !== 20
    ) {
      return
    }

    const updateTimer = () => {
      const elapsed = Math.floor(
        (Date.now() - startedAt) / 1000
      )

      const remaining = Math.max(
        0,
        TEST_DURATION - elapsed
      )

      setTimeLeft(remaining)
    }

    updateTimer()

    const timer = setInterval(updateTimer, 1000)

    return () => clearInterval(timer)
  }, [loading, submitted, startedAt, questions.length])

  // Save answers when the student selects an option.
  useEffect(() => {
    if (
      loading ||
      submitted ||
      questions.length !== 20 ||
      !auth.currentUser
    ) {
      return
    }

    const userId = auth.currentUser.uid

    const timeout = setTimeout(async () => {
      try {
        const testRef = doc(
          db,
          'users',
          userId,
          'dailyTests',
          testId
        )

        await setDoc(
          testRef,
          { answers },
          { merge: true }
        )
      } catch (err) {
        console.error('Unable to save answers:', err)
      }
    }, 500)

    return () => clearTimeout(timeout)
  }, [answers, loading, submitted, questions.length, testId])

  const handleAnswer = (questionId, selectedOption) => {
    if (submitted || submitting) return

    setAnswers((previous) => ({
      ...previous,
      [questionId]: selectedOption
    }))
  }

  async function handleSubmit() {
    if (
      submitting ||
      submitted ||
      questions.length !== 20
    ) {
      return
    }

    const user = auth.currentUser

    if (!user) {
      setError('Please log in again to submit your test.')
      return
    }

    try {
      setSubmitting(true)
      setError('')

      const correctCount = questions.filter(
        (question) =>
          answers[question.id] === question.correctAnswer
      ).length

      const attempted = Object.keys(answers).length

      const result = {
        subject,
        testType: 'Daily Test',
        date: todayKey,
        totalQuestions: 20,
        attempted,
        correctAnswers: correctCount,
        wrongAnswers: attempted - correctCount,
        unanswered: 20 - attempted,
        score: correctCount,
        percentage: Math.round((correctCount / 20) * 100),
        answers,
        questions,
        completedAt: new Date().toISOString()
      }

      // Use the same document ID to prevent duplicate history entries.
      const historyRef = doc(
        db,
        'users',
        user.uid,
        'testHistory',
        testId
      )

      const testRef = doc(
        db,
        'users',
        user.uid,
        'dailyTests',
        testId
      )

      await setDoc(historyRef, {
        ...result,
        createdAt: serverTimestamp()
      })

      await setDoc(
        testRef,
        {
          answers,
          score: correctCount,
          status: 'completed',
          submitted: true,
          timeLeft: 0,
          completedAt: serverTimestamp()
        },
        { merge: true }
      )

      setScore(correctCount)
      setTimeLeft(0)
      setSubmitted(true)
    } catch (err) {
      console.error('Test submission error:', err)
      setError('Unable to save your result. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  // Automatically submit when the timer reaches zero.
  useEffect(() => {
    if (
      timeLeft === 0 &&
      !submitted &&
      !loading &&
      questions.length === 20
    ) {
      handleSubmit()
    }
  }, [timeLeft, submitted, loading, questions.length])

  if (loading) {
    return (
      <div style={styles.center}>
        <h2>Preparing your Daily Test...</h2>
        <p>Please wait while your questions are loaded.</p>
      </div>
    )
  }

  if (error && questions.length === 0) {
    return (
      <div style={styles.center}>
        <h2>Daily Test</h2>
        <p style={styles.error}>{error}</p>
        <button
          style={styles.button}
          onClick={() => navigate('/')}
        >
          Back to Dashboard
        </button>
      </div>
    )
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <button
          style={styles.backButton}
          onClick={() => navigate('/')}
        >
          ← Dashboard
        </button>

        <h2>Nool to Knowledge</h2>

        <span style={styles.tag}>DAILY TEST</span>
      </header>

      <main style={styles.container}>
        <div style={styles.titleRow}>
          <div>
            <p style={styles.subtitle}>DAILY PRACTICE</p>
            <h1>{subject} Test</h1>
            <p>Answer all 20 questions and submit your test.</p>
          </div>

          <div style={styles.timer}>
            <span>TIME LEFT</span>
            <strong>{formatTime(timeLeft)}</strong>
          </div>
        </div>

        <div style={styles.progressBox}>
          <span>
            Answered: {Object.keys(answers).length} / 20
          </span>

          <div style={styles.progressTrack}>
            <div
              style={{
                ...styles.progressFill,
                width: `${(Object.keys(answers).length / 20) * 100}%`
              }}
            />
          </div>
        </div>

        {error && <p style={styles.error}>{error}</p>}

        {submitted && (
          <div style={styles.resultBox}>
            <h2>Test Completed!</h2>
            <strong>{score} / 20</strong>
            <p>
              Your score: {Math.round((score / 20) * 100)}%
            </p>
          </div>
        )}

        {questions.map((question, index) => (
          <section
            style={styles.questionCard}
            key={question.id}
          >
            <div style={styles.questionNumber}>
              Question {index + 1}
            </div>

            <h3>{question.question}</h3>

            <div style={styles.options}>
              {question.options.map((option, optionIndex) => {
                const selected =
                  answers[question.id] === option

                const isCorrect =
                  submitted &&
                  option === question.correctAnswer

                const isWrong =
                  submitted &&
                  selected &&
                  option !== question.correctAnswer

                return (
                  <button
                    key={optionIndex}
                    type="button"
                    disabled={submitted || submitting}
                    onClick={() =>
                      handleAnswer(question.id, option)
                    }
                    style={{
                      ...styles.option,
                      ...(selected ? styles.selectedOption : {}),
                      ...(isCorrect ? styles.correctOption : {}),
                      ...(isWrong ? styles.wrongOption : {})
                    }}
                  >
                    <span>
                      {String.fromCharCode(65 + optionIndex)}.
                    </span>
                    {option}
                  </button>
                )
              })}
            </div>

            {submitted && (
              <div style={styles.explanation}>
                <strong>Correct answer:</strong>{' '}
                {question.correctAnswer}
                <p>{question.explanation}</p>
              </div>
            )}
          </section>
        ))}

        {!submitted ? (
          <button
            style={styles.submitButton}
            disabled={submitting}
            onClick={handleSubmit}
          >
            {submitting ? 'Saving Result...' : 'Submit Test'}
          </button>
        ) : (
          <button
            style={styles.button}
            onClick={() => navigate('/')}
          >
            Back to Dashboard
          </button>
        )}
      </main>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#faf7ff',
    color: '#29213b',
    fontFamily: 'Arial, sans-serif',
    paddingBottom: '40px'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
    padding: '18px 5%',
    background: '#ffffff',
    borderBottom: '1px solid #eee5fa',
    flexWrap: 'wrap'
  },
  backButton: {
    border: 'none',
    background: 'transparent',
    color: '#6037a5',
    cursor: 'pointer',
    fontSize: '14px'
  },
  tag: {
    color: '#6037a5',
    background: '#f0e8ff',
    padding: '8px 13px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  container: {
    width: 'min(900px, 90%)',
    margin: '35px auto'
  },
  titleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '20px',
    flexWrap: 'wrap',
    marginBottom: '25px'
  },
  subtitle: {
    color: '#8056bb',
    fontSize: '12px',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  timer: {
    background: '#ffffff',
    border: '1px solid #e5d8f8',
    borderRadius: '12px',
    padding: '13px 22px',
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    color: '#6037a5'
  },
  progressBox: {
    background: '#ffffff',
    padding: '18px',
    borderRadius: '12px',
    marginBottom: '22px'
  },
  progressTrack: {
    height: '8px',
    background: '#eee8f7',
    borderRadius: '20px',
    marginTop: '10px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    background: '#8056bb',
    transition: 'width 0.2s'
  },
  questionCard: {
    background: '#ffffff',
    border: '1px solid #eee5fa',
    borderRadius: '14px',
    padding: '23px',
    marginBottom: '18px'
  },
  questionNumber: {
    color: '#8056bb',
    fontSize: '13px',
    fontWeight: 'bold',
    marginBottom: '12px'
  },
  options: {
    display: 'grid',
    gap: '10px',
    marginTop: '18px'
  },
  option: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    textAlign: 'left',
    width: '100%',
    padding: '13px',
    border: '1px solid #e7dff1',
    borderRadius: '9px',
    background: '#ffffff',
    color: '#352b45',
    cursor: 'pointer',
    fontSize: '14px'
  },
  selectedOption: {
    border: '2px solid #8056bb',
    background: '#f5efff'
  },
  correctOption: {
    border: '2px solid #26965d',
    background: '#eaf8ef'
  },
  wrongOption: {
    border: '2px solid #d94c4c',
    background: '#fff0f0'
  },
  explanation: {
    marginTop: '16px',
    padding: '13px',
    background: '#f5f0fc',
    borderRadius: '9px',
    fontSize: '14px'
  },
  resultBox: {
    background: '#eee7ff',
    color: '#51308b',
    textAlign: 'center',
    padding: '25px',
    borderRadius: '14px',
    marginBottom: '20px'
  },
  submitButton: {
    display: 'block',
    width: '100%',
    padding: '16px',
    background: '#6840a5',
    color: '#ffffff',
    border: 'none',
    borderRadius: '10px',
    fontWeight: 'bold',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '25px'
  },
  button: {
    padding: '13px 22px',
    background: '#6840a5',
    color: '#ffffff',
    border: 'none',
    borderRadius: '9px',
    cursor: 'pointer'
  },
  error: {
    color: '#c0392b',
    background: '#fff0ef',
    padding: '12px',
    borderRadius: '8px'
  },
  center: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '15px',
    padding: '25px',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif'
  }
}

export default DailyTest
