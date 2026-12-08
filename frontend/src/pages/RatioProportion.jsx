
import LearningLayout from '../components/LearningLayout'
import PracticeSection from '../components/PracticeSection'
import { ratioProportionQuestions } from '../data/aptitudeQuestions'

function RatioProportion() {
  return (
    <LearningLayout title="Ratio and Proportion">

      <p>Learn how to compare quantities and solve ratio problems.</p>

      <hr />

      <h2>1. What is a Ratio?</h2>
      <p>
        A ratio compares two quantities of the same kind using division.
      </p>
      <p><b>Example:</b> If there are 2 boys and 3 girls, the ratio is 2:3.</p>

      <h2>2. What is Proportion?</h2>
      <p>
        Proportion means two ratios are equal.
      </p>
      <p><b>Example:</b> 2:4 = 3:6</p>

      <hr />

      <h2>3. Important Rules and Formulas</h2>
      <ul>
        <li>Ratio of a to b = a:b</li>
        <li>Equivalent ratio: Multiply or divide both terms by the same non-zero number.</li>
        <li>If a:b = c:d, then a × d = b × c.</li>
        <li>To divide an amount in ratio a:b, first find total parts = a+b.</li>
        <li>First share = Total × a/(a+b)</li>
        <li>Second share = Total × b/(a+b)</li>
      </ul>

      <hr />

      <h2>4. Solved Examples</h2>

      <h3>Example 1: Simplify the ratio 20:30.</h3>
      <p>HCF of 20 and 30 = 10</p>
      <p>Divide both terms by 10.</p>
      <p>20:30 = 2:3</p>
      <p><b>Answer: 2:3</b></p>

      <h3>Example 2: Divide ₹500 in the ratio 2:3.</h3>
      <p>Total parts = 2 + 3 = 5</p>
      <p>First share = 500 × 2/5 = ₹200</p>
      <p>Second share = 500 × 3/5 = ₹300</p>
      <p><b>Answer: ₹200 and ₹300</b></p>

      <h3>Example 3: Find x if 3:4 = x:20.</h3>
      <p>3/4 = x/20</p>
      <p>4x = 3 × 20</p>
      <p>x = 60/4</p>
      <p><b>Answer: 15</b></p>

      <hr />

      <h2>5. Practice Questions</h2>
      <p>Test your understanding with these 10 Ratio and Proportion questions.</p>

      <PracticeSection questions={ratioProportionQuestions} />

    </LearningLayout>
  )
}

export default RatioProportion
