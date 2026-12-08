
import { useNavigate } from 'react-router-dom'
import LearningLayout from '../components/LearningLayout'

function CProgramming() {
  const navigate = useNavigate()

  return (
    <LearningLayout
      title="C Programming"
      subjectName="C Programming"
      topics={[]}
      progressKey="nool to knowledge-c-programming-progress"
    >
      <div className="lesson-content">

        <h2>Introduction to C Programming</h2>

        <p>
          C is a powerful programming language used to develop
          system software, embedded systems and applications.
          This course helps you learn C programming from the
          fundamentals to advanced coding concepts.
        </p>

        <h2>Choose Your Learning Level</h2>

        <p>
          Complete each level and pass its assessment to unlock
          the next level.
        </p>

        {/* BASIC LEVEL */}
        <div className="level-card">
          <h2>Basic Level</h2>
          <p>
            Start learning C programming from zero.
            Understand basic syntax, variables, operators,
            conditions and loops.
          </p>

          <p><strong>10 Topics</strong></p>

          <button onClick={() => navigate('/c-programming/basic')}>
            Start Basic Level
          </button>
        </div>

        {/* INTERMEDIATE LEVEL */}
        <div className="level-card">
          <h2>
            <span>🔒</span> Intermediate Level
          </h2>

          <p>
            Learn functions, arrays, strings, pointers,
            structures and problem-solving techniques.
          </p>

          <p><strong>10 Topics</strong></p>

          <button disabled>
            Complete Basic Level to Unlock
          </button>
        </div>

        {/* ADVANCED LEVEL */}
        <div className="level-card">
          <h2>
            <span>🔒</span> Advanced Level
          </h2>

          <p>
            Explore dynamic memory allocation, file handling,
            data structures, function pointers and advanced
            coding problems.
          </p>

          <p><strong>10 Topics</strong></p>

          <button disabled>
            Complete Intermediate Level to Unlock
          </button>
        </div>

      </div>
    </LearningLayout>
  )
}

export default CProgramming
