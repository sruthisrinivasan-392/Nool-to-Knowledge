
import LearningLayout from '../components/LearningLayout'
import PracticeSection from '../components/PracticeSection'
import { numberSystemQuestions } from '../data/aptitudeQuestions'

function NumberSystem() {
  return (
    <LearningLayout title="Number System">

      <p>Learn Number System from the basics.</p>

      <hr />

      <h2>1. What is a Number System?</h2>
      <p>
        A number system is a way of representing and classifying numbers.
        We use numbers in mathematics to count, measure and calculate.
      </p>

      <h2>2. Types of Numbers</h2>

      <h3>Natural Numbers (N)</h3>
      <p>Counting numbers starting from 1.</p>
      <p><b>Example:</b> 1, 2, 3, 4, 5, 6...</p>

      <h3>Whole Numbers (W)</h3>
      <p>Natural numbers including zero.</p>
      <p><b>Example:</b> 0, 1, 2, 3, 4, 5...</p>

      <h3>Integers (Z)</h3>
      <p>Positive numbers, negative numbers and zero.</p>
      <p><b>Example:</b> -3, -2, -1, 0, 1, 2, 3...</p>

      <h3>Rational Numbers (Q)</h3>
      <p>Numbers that can be written as p/q, where q is not zero.</p>
      <p><b>Example:</b> 1/2, 3/4, -5/2, 2</p>

      <h3>Irrational Numbers</h3>
      <p>
        Numbers that cannot be expressed as a fraction of two integers.
      </p>
      <p><b>Example:</b> √2, √3, π</p>

      <h3>Real Numbers (R)</h3>
      <p>All rational and irrational numbers together.</p>

      <hr />

      <h2>3. Important Rules</h2>
      <ul>
        <li>Even numbers are divisible by 2.</li>
        <li>Odd numbers are not divisible by 2.</li>
        <li>Prime numbers have exactly two positive factors.</li>
        <li>Composite numbers have more than two positive factors.</li>
        <li>1 is neither prime nor composite.</li>
      </ul>

      <hr />

      <h2>4. Solved Examples</h2>

      <h3>Example 1: Is 7 a prime number?</h3>
      <p>Factors of 7 are 1 and 7.</p>
      <p>It has exactly two factors.</p>
      <p><b>Answer: Yes, 7 is a prime number.</b></p>

      <h3>Example 2: Is 12 an even number?</h3>
      <p>12 ÷ 2 = 6, with no remainder.</p>
      <p><b>Answer: Yes, 12 is an even number.</b></p>

      <hr />

      <h2>5. Practice Questions</h2>

      <p>
        Test your understanding of Number System by answering these
        10 questions.
      </p>

      <PracticeSection questions={numberSystemQuestions} />

    </LearningLayout>
  )
}

export default NumberSystem
