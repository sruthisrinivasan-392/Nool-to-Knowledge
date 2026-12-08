
import LearningLayout from '../components/LearningLayout'
import PracticeSection from '../components/PracticeSection'
import { profitLossQuestions } from '../data/aptitudeQuestions'

function ProfitLoss() {
  return (
    <LearningLayout title="Profit and Loss">

      <p>Learn how to calculate profit, loss and selling prices.</p>

      <hr />

      <h2>1. Basic Concepts</h2>

      <p><b>Cost Price (CP):</b> The price at which an item is purchased.</p>
      <p><b>Selling Price (SP):</b> The price at which an item is sold.</p>
      <p><b>Profit:</b> When Selling Price is greater than Cost Price.</p>
      <p><b>Loss:</b> When Cost Price is greater than Selling Price.</p>

      <hr />

      <h2>2. Important Formulas</h2>
      <ul>
        <li>Profit = SP - CP</li>
        <li>Loss = CP - SP</li>
        <li>Profit Percentage = (Profit / CP) × 100</li>
        <li>Loss Percentage = (Loss / CP) × 100</li>
        <li>SP = CP + Profit</li>
        <li>SP = CP - Loss</li>
        <li>CP = SP - Profit</li>
        <li>CP = SP + Loss</li>
      </ul>

      <hr />

      <h2>3. Solved Examples</h2>

      <h3>Example 1: Find the profit.</h3>
      <p>Cost Price = ₹500</p>
      <p>Selling Price = ₹650</p>
      <p>Profit = SP - CP</p>
      <p>= 650 - 500</p>
      <p><b>Answer: ₹150 profit</b></p>

      <h3>Example 2: Find the loss percentage.</h3>
      <p>Cost Price = ₹800</p>
      <p>Selling Price = ₹600</p>
      <p>Loss = 800 - 600 = ₹200</p>
      <p>Loss Percentage = (200 / 800) × 100</p>
      <p><b>Answer: 25% loss</b></p>

      <h3>Example 3: Find the selling price.</h3>
      <p>Cost Price = ₹1,000</p>
      <p>Profit = 20%</p>
      <p>Profit = (20 / 100) × 1,000 = ₹200</p>
      <p>SP = 1,000 + 200</p>
      <p><b>Answer: ₹1,200</b></p>

      <hr />

      <h2>4. Practice Questions</h2>
      <p>Test your understanding with these 10 Profit and Loss questions.</p>

      <PracticeSection questions={profitLossQuestions} />

    </LearningLayout>
  )
}

export default ProfitLoss
