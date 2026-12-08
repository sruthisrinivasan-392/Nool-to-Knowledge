
import LearningLayout from '../components/LearningLayout'
import PracticeSection from '../components/PracticeSection'
import { timeAndWorkQuestions } from '../data/aptitudeQuestions'

function TimeAndWork() {
  return (
    <LearningLayout title="Time and Work">

      <p>Learn how to calculate the time required to complete a task.</p>

      <hr />

      <h2>1. Basic Concept</h2>
      <p>
        Time and Work problems explain how much work a person can complete
        in a given amount of time.
      </p>

      <hr />

      <h2>2. Important Formulas</h2>
      <ul>
        <li>Work = Efficiency × Time</li>
        <li>One day's work = 1 / Number of days</li>
        <li>Time = Total work / Efficiency</li>
        <li>
          If A takes x days and B takes y days, their combined one-day work
          = 1/x + 1/y
        </li>
      </ul>

      <hr />

      <h2>3. Solved Examples</h2>

      <h3>Example 1: A can complete a work in 10 days. How much work does A complete in one day?</h3>
      <p>One day's work = 1 / 10</p>
      <p><b>Answer: 1/10 of the work.</b></p>

      <h3>Example 2: A can complete a job in 10 days and B can complete it in 15 days. How many days will they take working together?</h3>
      <p>A's one-day work = 1/10</p>
      <p>B's one-day work = 1/15</p>
      <p>Combined work = 1/10 + 1/15 = 5/30 = 1/6</p>
      <p><b>Answer: 6 days.</b></p>

      <hr />

      <h2>4. Practice Questions</h2>
      <p>Test your understanding with these 10 Time and Work questions.</p>

      <PracticeSection questions={timeAndWorkQuestions} />

    </LearningLayout>
  )
}

export default TimeAndWork
