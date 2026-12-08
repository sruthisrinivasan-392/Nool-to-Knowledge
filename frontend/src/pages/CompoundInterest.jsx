
import LearningLayout from '../components/LearningLayout'
import PracticeSection from '../components/PracticeSection'
import { compoundInterestQuestions } from '../data/aptitudeQuestions'

function CompoundInterest() {
  return (
    <LearningLayout title="Compound Interest">

      <p>Understand compound interest with formulas and solved examples.</p>

      <hr />

      <h2>1. What is Compound Interest?</h2>
      <p>
        Compound Interest is interest calculated on the original principal
        and also on the interest added during previous periods.
      </p>

      <p>
        <b>Simple Interest:</b> Interest is calculated only on the original
        principal.
      </p>
      <p>
        <b>Compound Interest:</b> Interest is calculated on the updated amount.
      </p>

      <hr />

      <h2>2. Important Terms</h2>
      <ul>
        <li><b>Principal (P):</b> Original amount.</li>
        <li><b>Rate (R):</b> Interest rate per year.</li>
        <li><b>Time (T):</b> Duration in years.</li>
        <li><b>Amount (A):</b> Principal plus compound interest.</li>
        <li><b>Compound Interest (CI):</b> Amount minus principal.</li>
      </ul>

      <hr />

      <h2>3. Important Formulas</h2>
      <ul>
        <li>Amount = P × (1 + R/100)<sup>T</sup></li>
        <li>CI = Amount - Principal</li>
        <li>For half-yearly compounding: Rate = R/2 and Time = 2T</li>
        <li>For quarterly compounding: Rate = R/4 and Time = 4T</li>
      </ul>

      <hr />

      <h2>4. Solved Examples</h2>

      <h3>Example 1: Find Compound Interest.</h3>
      <p>Principal = ₹1,000</p>
      <p>Rate = 10% per year</p>
      <p>Time = 2 years</p>
      <p>Amount = 1000 × (1 + 10/100)²</p>
      <p>= 1000 × 1.21 = ₹1,210</p>
      <p>CI = 1210 - 1000</p>
      <p><b>Answer: ₹210</b></p>

      <h3>Example 2: Find the amount.</h3>
      <p>Principal = ₹2,000</p>
      <p>Rate = 5% per year</p>
      <p>Time = 2 years</p>
      <p>Amount = 2000 × (1.05)²</p>
      <p><b>Answer: ₹2,205</b></p>

      <h3>Example 3: Difference between CI and SI.</h3>
      <p>Principal = ₹1,000</p>
      <p>Rate = 10% per year</p>
      <p>Time = 2 years</p>
      <p>CI = ₹210</p>
      <p>SI = (1000 × 10 × 2) / 100 = ₹200</p>
      <p>Difference = 210 - 200</p>
      <p><b>Answer: ₹10</b></p>

      <hr />

      <h2>5. Practice Questions</h2>
      <p>Test your understanding with these 10 Compound Interest questions.</p>

      <PracticeSection questions={compoundInterestQuestions} />

    </LearningLayout>
  )
}

export default CompoundInterest
