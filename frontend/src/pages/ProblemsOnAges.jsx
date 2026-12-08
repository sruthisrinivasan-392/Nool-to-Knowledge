
import LearningLayout from '../components/LearningLayout'
import PracticeSection from '../components/PracticeSection'
import { problemsOnAgesQuestions } from '../data/aptitudeQuestions'

function ProblemsOnAges() {
  return (
    <LearningLayout title="Problems on Ages">

      <p>Learn how to solve age-related aptitude questions.</p>

      <hr />

      <h2>1. Basic Concepts</h2>
      <p>
        Problems on Ages involve calculating the present, past or future
        ages of people using mathematical equations.
      </p>

      <hr />

      <h2>2. Important Concepts</h2>
      <ul>
        <li>After n years: Present age + n</li>
        <li>Before n years: Present age - n</li>
        <li>Age difference between two people remains constant.</li>
        <li>If someone's age is x, twice their age is 2x.</li>
      </ul>

      <hr />

      <h2>3. Solved Examples</h2>

      <h3>Example 1: Ravi is 20 years old. What will his age be after 5 years?</h3>
      <p>Future age = Present age + 5</p>
      <p>Future age = 20 + 5 = <b>25 years</b></p>

      <h3>Example 2: A father is 40 years old and his son is 10 years old. What is the difference between their ages?</h3>
      <p>Age difference = 40 - 10</p>
      <p><b>Answer: 30 years.</b></p>

      <hr />

      <h2>4. Practice Questions</h2>
      <p>Test your understanding with these 10 Problems on Ages questions.</p>

      <PracticeSection questions={problemsOnAgesQuestions} />

    </LearningLayout>
  )
}

export default ProblemsOnAges
