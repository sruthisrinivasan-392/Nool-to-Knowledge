
import { useState } from 'react'

function PracticeSection({ questions }) {
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleAnswer = (questionIndex, option) => {
    setAnswers({
      ...answers,
      [questionIndex]: option
    })
  }

  const handleSubmit = () => {
    setSubmitted(true)
  }

  const handleRetry = () => {
    setAnswers({})
    setSubmitted(false)
  }

  const score = questions.filter(
    (question, index) => answers[index] === question.answer
  ).length

  return (
    <div className="practice-section">
      <h2>Practice Questions</h2>

      <p>Test your understanding by answering these questions.</p>

      <p>
        <b>Total Questions:</b> {questions.length}
      </p>

      {questions.map((question, index) => (
        <div className="practice-question" key={index}>
          <h3>
            {index + 1}. {question.question}
          </h3>

          {question.options.map((option) => (
            <label className="practice-option" key={option}>
              <input
                type="radio"
                name={`question-${index}`}
                value={option}
                checked={answers[index] === option}
                disabled={submitted}
                onChange={() => handleAnswer(index, option)}
              />
              {' '}{option}
            </label>
          ))}

          {submitted && (
            <div className="answer-explanation">
              <p>
                <b>Correct Answer:</b> {question.answer}
              </p>

              <p>
                <b>Explanation:</b> {question.explanation}
              </p>

              <p style={{
                color: answers[index] === question.answer ? 'green' : 'red'
              }}>
                {answers[index] === question.answer
                  ? 'Correct!'
                  : 'Incorrect'}
              </p>
            </div>
          )}
        </div>
      ))}

      {!submitted ? (
        <button
          className="practice-submit"
          onClick={handleSubmit}
        >
          Submit Answers
        </button>
      ) : (
        <div className="practice-result">
          <h3>Your Result</h3>
          <h2>{score} / {questions.length}</h2>
          <p>You answered {score} questions correctly.</p>

          <button
            className="practice-submit"
            onClick={handleRetry}
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  )
}

export default PracticeSection
