
import LearningLayout from '../components/LearningLayout'
import PracticeSection from '../components/PracticeSection'
import { simplificationQuestions } from '../data/aptitudeQuestions'

function Simplification() {
  return (
    <LearningLayout title="Simplification">

      <p>Learn how to solve mathematical expressions quickly and correctly.</p>

      <hr />

      <h2>1. What is Simplification?</h2>
      <p>
        Simplification means solving a mathematical expression by following
        the correct order of operations.
      </p>

      <h2>2. BODMAS Rule</h2>
      <p>
        BODMAS tells us the order in which mathematical operations should
        be performed.
      </p>

      <ul>
        <li><b>B</b> – Brackets</li>
        <li><b>O</b> – Orders (powers and roots)</li>
        <li><b>D</b> – Division</li>
        <li><b>M</b> – Multiplication</li>
        <li><b>A</b> – Addition</li>
        <li><b>S</b> – Subtraction</li>
      </ul>

      <p>
        <b>Important:</b> Division and multiplication have equal priority.
        Solve from left to right. Addition and subtraction also have equal
        priority and are solved from left to right.
      </p>

      <hr />

      <h2>3. Solved Examples</h2>

      <h3>Example 1: 10 + 5 × 2</h3>
      <p>Step 1: Multiplication first = 5 × 2 = 10</p>
      <p>Step 2: Addition = 10 + 10</p>
      <p><b>Answer: 20</b></p>

      <h3>Example 2: (20 + 10) ÷ 5</h3>
      <p>Step 1: Brackets = 20 + 10 = 30</p>
      <p>Step 2: Division = 30 ÷ 5</p>
      <p><b>Answer: 6</b></p>

      <h3>Example 3: 24 ÷ 4 × 3</h3>
      <p>Step 1: Division from left to right = 24 ÷ 4 = 6</p>
      <p>Step 2: Multiplication = 6 × 3</p>
      <p><b>Answer: 18</b></p>

      <hr />

      <h2>4. Practice Questions</h2>
      <p>Test your understanding with these 10 Simplification questions.</p>

      <PracticeSection questions={simplificationQuestions} />

    </LearningLayout>
  )
}

export default Simplification

