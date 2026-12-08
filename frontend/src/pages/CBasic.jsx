
import { useNavigate } from 'react-router-dom'
import LearningLayout from '../components/LearningLayout'

export const cBasicTopics = [
  { title: 'Introduction to C', path: '/c-programming/basic/introduction' },
  { title: 'Structure of a C Program', path: '/c-programming/basic/program-structure' },
  { title: 'Keywords and Identifiers', path: '/c-programming/basic/keywords-identifiers' },
  { title: 'Variables and Constants', path: '/c-programming/basic/variables-constants' },
  { title: 'Data Types', path: '/c-programming/basic/data-types' },
  { title: 'Input and Output', path: '/c-programming/basic/input-output' },
  { title: 'Operators', path: '/c-programming/basic/operators' },
  { title: 'Type Conversion', path: '/c-programming/basic/type-conversion' },
  { title: 'Conditional Statements', path: '/c-programming/basic/conditional-statements' },
  { title: 'Loops', path: '/c-programming/basic/loops' },
]

function CBasic() {
  const navigate = useNavigate()

  return (
    <LearningLayout
      title="C Programming - Basic Level"
      subjectName="C Programming - Basic"
      topics={cBasicTopics}
      progressKey="prepai-c-basic-progress"
    >
      <div className="lesson-content">

        <h2>Welcome to Basic C Programming</h2>

        <p>
          This level introduces C programming from the beginning.
          You will learn how to write programs, understand syntax,
          use variables and work with different data types.
        </p>

        <h2>What You Will Learn</h2>

        <ul>
          <li>Understand the fundamentals of C programming.</li>
          <li>Write and execute your first C program.</li>
          <li>Work with variables, constants and data types.</li>
          <li>Understand operators and expressions.</li>
          <li>Use conditions and loops to solve problems.</li>
        </ul>

        <h2>Topics Covered</h2>

        <p>
          Select any topic from the left sidebar to start learning.
          Each topic will include explanations, syntax, examples
          and practice questions.
        </p>

        {/* BASIC LEVEL ASSESSMENT */}

        <div className="level-card">
          <h2>Basic Level Assessment</h2>

          <p>
            Complete all 10 Basic topics and take the final
            assessment to unlock Intermediate Level.
          </p>

          <p>
            <strong>10 Questions | 70% Passing Score</strong>
          </p>

          <button
            onClick={() =>
              navigate('/c-programming/basic/assessment')
            }
          >
            Start Basic Assessment
          </button>
        </div>

      </div>
    </LearningLayout>
  )
}

export default CBasic
