
import LearningLayout from '../components/LearningLayout'
import PracticeSection from '../components/PracticeSection'
import { averageQuestions } from '../data/aptitudeQuestions'

function Average() {
  return (
    <LearningLayout title="Average">

      <p>Learn the basics of Average with formulas and examples.</p>

      <hr />

      <h2>1. What is Average?</h2>
      <p>
        Average is the value we get when we divide the sum of all
        observations by the total number of observations.
      </p>

      <hr />

      <h2>2. Important Formulas</h2>
      <ul>
        <li>Average = Sum of observations / Number of observations</li>
        <li>Sum = Average × Number of observations</li>
        <li>Number of observations = Sum / Average</li>
      </ul>

      <hr />

      <h2>3. Solved Examples</h2>

      <h3>Example 1: Find the average of 10, 20, 30 and 40.</h3>
      <p>Sum = 10 + 20 + 30 + 40 = 100</p>
      <p>Number of values = 4</p>
      <p>Average = 100 / 4 = <b>25</b></p>

      <h3>Example 2: The average of 5 numbers is 12. Find their total sum.</h3>
      <p>Sum = Average × Number of values</p>
      <p>Sum = 12 × 5 = <b>60</b></p>

      <hr />

      <h2>4. Practice Questions</h2>
      <p>Test your understanding with these 10 Average questions.</p>

      <PracticeSection questions={averageQuestions} />

    </LearningLayout>
  )
}

export default Average
