
import LearningLayout from '../components/LearningLayout'
import PracticeSection from '../components/PracticeSection'
import { percentageQuestions } from '../data/aptitudeQuestions'

function Percentage() {
  return (
    <LearningLayout title="Percentage">

      <p>Learn percentage calculations from basics with simple examples.</p>

      <hr />

      <h2>1. What is Percentage?</h2>
      <p>
        Percentage means a value out of 100. The symbol used for percentage is %.
      </p>
      <p><b>Example:</b> 50% means 50 out of 100.</p>

      <h2>2. Important Formulas</h2>
      <ul>
        <li>Percentage = (Value / Total Value) × 100</li>
        <li>Value = (Percentage × Total Value) / 100</li>
        <li>Percentage increase = (Increase / Original Value) × 100</li>
        <li>Percentage decrease = (Decrease / Original Value) × 100</li>
      </ul>

      <h2>3. Common Percentage to Fraction Conversions</h2>
      <ul>
        <li>10% = 1/10</li>
        <li>20% = 1/5</li>
        <li>25% = 1/4</li>
        <li>50% = 1/2</li>
        <li>75% = 3/4</li>
        <li>100% = 1</li>
      </ul>

      <hr />

      <h2>4. Solved Examples</h2>

      <h3>Example 1: Find 20% of 500.</h3>
      <p>Step 1: Formula = (20 / 100) × 500</p>
      <p>Step 2: 0.2 × 500 = 100</p>
      <p><b>Answer: 100</b></p>

      <h3>Example 2: A student scores 80 marks out of 100. Find the percentage.</h3>
      <p>Percentage = (80 / 100) × 100</p>
      <p><b>Answer: 80%</b></p>

      <h3>Example 3: A price increases from ₹200 to ₹250. Find the percentage increase.</h3>
      <p>Increase = 250 - 200 = 50</p>
      <p>Percentage increase = (50 / 200) × 100</p>
      <p><b>Answer: 25%</b></p>

      <hr />

      <h2>5. Practice Questions</h2>
      <p>Test your understanding with these 10 Percentage questions.</p>

      <PracticeSection questions={percentageQuestions} />

    </LearningLayout>
  )
}

export default Percentage
