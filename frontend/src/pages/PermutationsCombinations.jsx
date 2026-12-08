
import LearningLayout from '../components/LearningLayout'
import PracticeSection from '../components/PracticeSection'
import { permutationsCombinationsQuestions } from '../data/aptitudeQuestions'

function PermutationsCombinations() {
  return (
    <LearningLayout title="Permutations and Combinations">

      <p>Learn the basics of arrangements and selections.</p>

      <hr />

      <h2>1. What is Permutation?</h2>
      <p>
        Permutation means arranging objects in a particular order.
        Here, order is important.
      </p>

      <hr />

      <h2>2. What is Combination?</h2>
      <p>
        Combination means selecting objects from a group.
        Here, order is not important.
      </p>

      <hr />

      <h2>3. Important Formulas</h2>
      <ul>
        <li>Factorial: n! = n × (n-1) × ... × 1</li>
        <li>0! = 1</li>
        <li>Permutation: nPr = n! / (n-r)!</li>
        <li>Combination: nCr = n! / [r! × (n-r)!]</li>
      </ul>

      <hr />

      <h2>4. Solved Examples</h2>

      <h3>Example 1: Permutation</h3>
      <p>How many ways can 3 different books be arranged?</p>
      <p>Number of arrangements = 3!</p>
      <p>3! = 3 × 2 × 1 = <b>6 ways</b></p>

      <h3>Example 2: Combination</h3>
      <p>How many ways can 2 students be selected from 4 students?</p>
      <p>4C2 = 4! / (2! × 2!)</p>
      <p>4C2 = 24 / 4 = <b>6 ways</b></p>

      <hr />

      <h2>5. Difference Between Permutation and Combination</h2>
      <ul>
        <li>Permutation: Order matters.</li>
        <li>Combination: Order does not matter.</li>
      </ul>

      <hr />

      <h2>6. Practice Questions</h2>
      <p>Test your understanding with these 10 Permutations and Combinations questions.</p>

      <PracticeSection questions={permutationsCombinationsQuestions} />

    </LearningLayout>
  )
}

export default PermutationsCombinations
