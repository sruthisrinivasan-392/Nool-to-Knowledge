
import LearningLayout from '../components/LearningLayout'
import PracticeSection from '../components/PracticeSection'
import { simpleInterestQuestions } from '../data/aptitudeQuestions'

function SimpleInterest() {
  return (
    <LearningLayout title="Simple Interest">

      <p>Learn how to calculate simple interest with easy examples.</p>

      <hr />

      <h2>1. What is Simple Interest?</h2>
      <p>
        Simple Interest is the extra amount paid or earned on the original
        amount of money (Principal) over a period of time.
      </p>

      <h2>2. Important Terms</h2>
      <ul>
        <li><b>Principal (P):</b> Original amount of money borrowed or invested.</li>
        <li><b>Rate (R):</b> Interest rate per year.</li>
        <li><b>Time (T):</b> Duration in years.</li>
        <li><b>Simple Interest (SI):</b> Extra money paid or earned.</li>
        <li><b>Amount (A):</b> Principal + Simple Interest.</li>
      </ul>

      <hr />

      <h2>3. Important Formulas</h2>
      <ul>
        <li>SI = (P × R × T) / 100</li>
        <li>Amount = Principal + Simple Interest</li>
        <li>Principal = (SI × 100) / (R × T)</li>
        <li>Rate = (SI × 100) / (P × T)</li>
        <li>Time = (SI × 100) / (P × R)</li>
      </ul>

      <hr />

      <h2>4. Solved Examples</h2>

      <h3>Example 1: Find Simple Interest.</h3>
      <p>Principal = ₹5,000</p>
      <p>Rate = 10% per year</p>
      <p>Time = 2 years</p>
      <p>SI = (P × R × T) / 100</p>
      <p>= (5000 × 10 × 2) / 100</p>
      <p><b>Answer: ₹1,000</b></p>

      <h3>Example 2: Find the total amount.</h3>
      <p>Principal = ₹2,000</p>
      <p>Simple Interest = ₹400</p>
      <p>Amount = 2,000 + 400</p>
      <p><b>Answer: ₹2,400</b></p>

      <h3>Example 3: Find the rate.</h3>
      <p>Principal = ₹1,000</p>
      <p>Simple Interest = ₹200</p>
      <p>Time = 2 years</p>
      <p>R = (SI × 100) / (P × T)</p>
      <p>= (200 × 100) / (1000 × 2)</p>
      <p><b>Answer: 10% per year</b></p>

      <hr />

      <h2>5. Practice Questions</h2>
      <p>Test your understanding with these 10 Simple Interest questions.</p>

      <PracticeSection questions={simpleInterestQuestions} />

    </LearningLayout>
  )
}

export default SimpleInterest
