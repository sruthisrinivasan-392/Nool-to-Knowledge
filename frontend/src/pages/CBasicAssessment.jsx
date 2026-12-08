
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const questions = [
  {
    question: 'Who developed the C programming language?',
    options: ['James Gosling', 'Dennis Ritchie', 'Bjarne Stroustrup', 'Guido van Rossum'],
    answer: 1
  },
  {
    question: 'Which header file is used for printf() and scanf()?',
    options: ['stdlib.h', 'string.h', 'stdio.h', 'math.h'],
    answer: 2
  },
  {
    question: 'Which of the following is a valid C identifier?',
    options: ['2number', 'total marks', 'total_marks', 'int'],
    answer: 2
  },
  {
    question: 'Which keyword is used to declare an integer variable?',
    options: ['float', 'int', 'char', 'double'],
    answer: 1
  },
  {
    question: 'Which format specifier is used for an integer?',
    options: ['%f', '%c', '%s', '%d'],
    answer: 3
  },
  {
    question: 'Which operator is used to find the remainder?',
    options: ['/', '%', '*', '+'],
    answer: 1
  },
  {
    question: 'What is the result of (float)10 / 4?',
    options: ['2', '2.0', '2.5', '3'],
    answer: 2
  },
  {
    question: 'Which statement is used to select between multiple fixed choices?',
    options: ['for', 'switch', 'while', 'continue'],
    answer: 1
  },
  {
    question: 'Which loop executes at least once?',
    options: ['for', 'while', 'do-while', 'None'],
    answer: 2
  },
  {
    question: 'Which statement immediately terminates a loop?',
    options: ['continue', 'break', 'return', 'if'],
    answer: 1
  }
]

const basicTopicPaths = [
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

function CBasicAssessment() {
  const navigate = useNavigate()

  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const progress = JSON.parse(
    localStorage.getItem('nool to knowledge-c-basic-progress') || '{}'
  )

  const allTopicsCompleted = basicTopicPaths.every(
    (path) => progress[path]?.completed === true
  )

  const score = questions.filter(
    (question, index) => answers[index] === question.answer
  ).length

  const passed = score >= 7

  const handleSubmit = () => {
    if (Object.keys(answers).length !== questions.length) {
      alert('Please answer all 10 questions before submitting.')
      return
    }

    setSubmitted(true)

    if (passed) {
      localStorage.setItem(
        'nool to knowledge-c-basic-assessment-passed',
        'true'
      )
    }
  }

  if (!allTopicsCompleted) {
    return (
      <div className="assessment-page">
        <div className="assessment-card">
          <h1>Basic Level Assessment</h1>
          <h2>Complete all 10 lessons first!</h2>
          <p>
            You must complete every Basic Level topic before
            taking the final assessment.
          </p>
          <button onClick={() => navigate('/c-programming/basic')}>
            Back to Basic Lessons
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="assessment-page">
      <div className="assessment-card">
        <h1>C Programming - Basic Assessment</h1>

        <p>
          Test your understanding of the 10 Basic C Programming topics.
        </p>

        <p><strong>Total Questions:</strong> 10</p>
        <p><strong>Passing Score:</strong> 7 out of 10 (70%)</p>

        {!submitted ? (
          <>
            {questions.map((question, index) => (
              <div className="assessment-question" key={index}>
                <h3>
                  {index + 1}. {question.question}
                </h3>

                {question.options.map((option, optionIndex) => (
                  <label key={optionIndex}>
                    <input
                      type="radio"
                      name={`question-${index}`}
                      checked={answers[index] === optionIndex}
                      onChange={() =>
                        setAnswers((previous) => ({
                          ...previous,
                          [index]: optionIndex
                        }))
                      }
                    />
                    {option}
                  </label>
                ))}
              </div>
            ))}

            <button
              className="assessment-submit"
              onClick={handleSubmit}
            >
              Submit Assessment
            </button>
          </>
        ) : (
          <div className="assessment-result">
            <h2>Assessment Result</h2>

            <h3>Your Score: {score}/10</h3>

            {passed ? (
              <>
                <h2>Congratulations! You Passed!</h2>
                <p>Intermediate Level is now eligible to unlock.</p>
                <button
                  onClick={() => navigate('/c-programming')}
                >
                  Return to C Programming
                </button>
              </>
            ) : (
              <>
                <h2>Keep Practicing!</h2>
                <p>
                  You need at least 7 correct answers to pass.
                  Revise the lessons and try again.
                </p>
                <button
                  onClick={() => {
                    setAnswers({})
                    setSubmitted(false)
                  }}
                >
                  Retake Assessment
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default CBasicAssessment
