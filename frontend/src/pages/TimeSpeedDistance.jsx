
import LearningLayout from '../components/LearningLayout'
import PracticeSection from '../components/PracticeSection'
import { timeSpeedDistanceQuestions } from '../data/aptitudeQuestions'

function TimeSpeedDistance() {
  return (
    <LearningLayout title="Time, Speed and Distance">

      <p>Learn how to calculate speed, time and distance.</p>

      <hr />

      <h2>1. Basic Concepts</h2>
      <ul>
        <li><b>Speed:</b> Distance travelled in a unit of time.</li>
        <li><b>Distance:</b> Total length travelled.</li>
        <li><b>Time:</b> Duration taken to travel.</li>
      </ul>

      <hr />

      <h2>2. Important Formulas</h2>
      <ul>
        <li>Speed = Distance / Time</li>
        <li>Distance = Speed × Time</li>
        <li>Time = Distance / Speed</li>
        <li>1 km/hr = 5/18 m/s</li>
        <li>1 m/s = 18/5 km/hr</li>
      </ul>

      <hr />

      <h2>3. Solved Examples</h2>

      <h3>Example 1: A car travels 120 km in 2 hours. Find its speed.</h3>
      <p>Speed = Distance / Time</p>
      <p>Speed = 120 / 2 = <b>60 km/hr</b></p>

      <h3>Example 2: A person travels at 40 km/hr for 3 hours. Find the distance.</h3>
      <p>Distance = Speed × Time</p>
      <p>Distance = 40 × 3 = <b>120 km</b></p>

      <hr />

      <h2>4. Practice Questions</h2>
      <p>Test your understanding with these 10 Time, Speed and Distance questions.</p>

      <PracticeSection questions={timeSpeedDistanceQuestions} />

    </LearningLayout>
  )
}

export default TimeSpeedDistance
