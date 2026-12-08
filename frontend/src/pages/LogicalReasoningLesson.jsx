
import { useParams } from 'react-router-dom'
import LearningLayout from '../components/LearningLayout'
import PracticeSection from '../components/PracticeSection'
import { logicalReasoningTopics } from './LogicalReasoning'

import {
  numberSeriesQuestions,
  alphabetSeriesQuestions,
  codingDecodingQuestions,
  bloodRelationsQuestions,
  directionSenseQuestions,
  seatingArrangementQuestions,
  rankingOrderQuestions,
  analogyQuestions,
  classificationQuestions,
  syllogismQuestions,
  statementConclusionQuestions,
  puzzleQuestions
} from '../data/logicalReasoningQuestions'

function LogicalReasoningLesson() {
  const { topicSlug } = useParams()

  const selectedTopic = logicalReasoningTopics.find(
    (item) => item.path.endsWith(topicSlug)
  )

  const topic = selectedTopic?.title || 'Logical Reasoning'

  return (
    <LearningLayout
      title={topic}
      subjectName="Logical Reasoning"
      topics={logicalReasoningTopics}
      progressKey="nool to knowledge-logical-reasoning-progress"
    >
      <h2>Introduction</h2>

      <p>
        Welcome to {topic}. In this lesson, you will learn the
        basic concepts, understand solving methods and practise
        questions step by step.
      </p>

      {/* NUMBER SERIES */}
      {topicSlug === 'number-series' && (
        <>
          <h2>Important Concepts</h2>

          <h3>1. Addition Series</h3>
          <p>In this pattern, a fixed number is added to each number.</p>
          <p><strong>Example:</strong> 2, 4, 6, 8, 10</p>
          <p><strong>Logic:</strong> Add 2 to every number.</p>

          <h3>2. Subtraction Series</h3>
          <p>A fixed number is subtracted from each number.</p>
          <p><strong>Example:</strong> 20, 17, 14, 11, 8</p>
          <p><strong>Logic:</strong> Subtract 3 from every number.</p>

          <h3>3. Multiplication Series</h3>
          <p>Each number is multiplied by a fixed number.</p>
          <p><strong>Example:</strong> 3, 6, 12, 24, 48</p>
          <p><strong>Logic:</strong> Multiply by 2.</p>

          <h3>4. Division Series</h3>
          <p>Each number is divided by a fixed number.</p>
          <p><strong>Example:</strong> 64, 32, 16, 8, 4</p>
          <p><strong>Logic:</strong> Divide by 2.</p>

          <h3>5. Square Number Series</h3>
          <p>Numbers are formed by multiplying a number by itself.</p>
          <p><strong>Example:</strong> 1, 4, 9, 16, 25</p>
          <p><strong>Logic:</strong> 1², 2², 3², 4², 5².</p>

          <h3>6. Cube Number Series</h3>
          <p>Numbers are formed by multiplying a number three times.</p>
          <p><strong>Example:</strong> 1, 8, 27, 64, 125</p>
          <p><strong>Logic:</strong> 1³, 2³, 3³, 4³, 5³.</p>

          <h3>7. Fibonacci Series</h3>
          <p>Each number is the sum of the previous two numbers.</p>
          <p><strong>Example:</strong> 1, 1, 2, 3, 5, 8, 13</p>
          <p><strong>Logic:</strong> 5 + 8 = 13.</p>

          <h3>8. Increasing Difference Series</h3>
          <p>The difference between consecutive numbers increases.</p>
          <p><strong>Example:</strong> 2, 6, 12, 20, 30</p>
          <p><strong>Logic:</strong> Add 4, then 6, then 8, then 10.</p>

          <h2>Solved Examples</h2>

          <h3>Example 1: Addition Pattern</h3>
          <p><strong>Question:</strong> Find the next number: 2, 4, 6, 8, ?</p>
          <p>Step 1: Find the difference between numbers.</p>
          <p>4 - 2 = 2, 6 - 4 = 2, 8 - 6 = 2</p>
          <p>Step 2: Add 2 to the last number.</p>
          <p><strong>Answer: 10</strong></p>

          <h3>Example 2: Multiplication Pattern</h3>
          <p><strong>Question:</strong> Find the next number: 5, 10, 20, 40, ?</p>
          <p>Step 1: Check the multiplication pattern.</p>
          <p>5 × 2 = 10, 10 × 2 = 20, 20 × 2 = 40</p>
          <p>Step 2: Multiply 40 by 2.</p>
          <p><strong>Answer: 80</strong></p>

          <h3>Example 3: Square Pattern</h3>
          <p><strong>Question:</strong> Find the next number: 1, 4, 9, 16, ?</p>
          <p>Step 1: Identify the square numbers.</p>
          <p>1² = 1, 2² = 4, 3² = 9, 4² = 16</p>
          <p>Step 2: Calculate 5².</p>
          <p><strong>Answer: 25</strong></p>

          <h2>Practice Questions</h2>
          <p>Test your understanding by answering these 10 questions.</p>
          <PracticeSection questions={numberSeriesQuestions} />
        </>
      )}

      {/* ALPHABET SERIES */}
      {topicSlug === 'alphabet-series' && (
        <>
          <h2>Important Concepts</h2>

          <h3>1. Alphabet Positions</h3>
          <p>Every letter has a position from 1 to 26.</p>
          <p><strong>Example:</strong> A = 1, B = 2, C = 3, D = 4 ... Z = 26.</p>

          <h3>2. Forward Alphabet Series</h3>
          <p>Letters move forward in alphabetical order.</p>
          <p><strong>Example:</strong> A, B, C, D, E</p>
          <p><strong>Logic:</strong> Move forward by 1 position.</p>

          <h3>3. Backward Alphabet Series</h3>
          <p>Letters move backwards in alphabetical order.</p>
          <p><strong>Example:</strong> Z, Y, X, W, V</p>
          <p><strong>Logic:</strong> Move backward by 1 position.</p>

          <h3>4. Skipping Letter Series</h3>
          <p>One or more letters are skipped between consecutive letters.</p>
          <p><strong>Example:</strong> A, C, E, G, I</p>
          <p><strong>Logic:</strong> Skip one letter each time.</p>

          <h3>5. Increasing Letter Gap</h3>
          <p>The number of skipped positions increases gradually.</p>
          <p><strong>Example:</strong> B, E, I, N, T</p>
          <p><strong>Logic:</strong> Move +3, +4, +5, then +6 positions.</p>

          <h3>6. Alternate Alphabet Series</h3>
          <p>Two different letter patterns are combined in one series.</p>
          <p><strong>Example:</strong> A, Z, B, Y, C, X, D</p>
          <p><strong>Logic:</strong> First pattern moves forward; second moves backward.</p>

          <h2>Solved Examples</h2>

          <h3>Example 1: Forward Pattern</h3>
          <p><strong>Question:</strong> Find the next letter: A, B, C, D, ?</p>
          <p>Step 1: Observe the alphabetical order.</p>
          <p>Step 2: The next letter after D is E.</p>
          <p><strong>Answer: E</strong></p>

          <h3>Example 2: Skipping Pattern</h3>
          <p><strong>Question:</strong> Find the next letter: A, C, E, G, ?</p>
          <p>Step 1: Identify the positions: 1, 3, 5, 7.</p>
          <p>Step 2: Each position increases by 2.</p>
          <p>Step 3: The next position is 9.</p>
          <p><strong>Answer: I</strong></p>

          <h3>Example 3: Backward Pattern</h3>
          <p><strong>Question:</strong> Find the next letter: Z, Y, X, W, ?</p>
          <p>Step 1: Observe the reverse alphabetical order.</p>
          <p>Step 2: The next letter after W in reverse order is V.</p>
          <p><strong>Answer: V</strong></p>

          <h2>Practice Questions</h2>
          <p>Test your understanding with these 10 Alphabet Series questions.</p>
          <PracticeSection questions={alphabetSeriesQuestions} />
        </>
      )}

      {/* CODING AND DECODING */}
      {topicSlug === 'coding-decoding' && (
        <>
          <h2>Important Concepts</h2>

          <h3>1. Alphabet Position Coding</h3>
          <p>
            Each letter is replaced by its position in the alphabet.
            For example, A = 1, B = 2, C = 3 and so on.
          </p>
          <p><strong>Example:</strong> CAT = 3-1-20.</p>

          <h3>2. Forward Letter Coding</h3>
          <p>Each letter is moved forward by a fixed number of positions.</p>
          <p><strong>Example:</strong> CAT becomes DBU.</p>
          <p><strong>Logic:</strong> C → D, A → B, T → U.</p>

          <h3>3. Backward Letter Coding</h3>
          <p>Each letter is moved backward by a fixed number of positions.</p>
          <p><strong>Example:</strong> DBU becomes CAT.</p>

          <h3>4. Reverse Word Coding</h3>
          <p>The letters of a word are written in reverse order.</p>
          <p><strong>Example:</strong> APPLE becomes ELPPA.</p>

          <h3>5. Number Coding</h3>
          <p>Letters are converted into numbers using their alphabet positions.</p>
          <p><strong>Example:</strong> RAM = 18-1-13.</p>

          <h3>6. Reverse Alphabet Coding</h3>
          <p>
            Each letter is assigned the position of its opposite letter
            in the reverse alphabet.
          </p>
          <p><strong>Example:</strong> A = 26, B = 25, C = 24 ... Z = 1.</p>

          <h2>Solved Examples</h2>

          <h3>Example 1: Forward Letter Coding</h3>
          <p><strong>Question:</strong> If CAT is coded as DBU, how is DOG coded?</p>
          <p>Step 1: Compare each letter: C → D, A → B, T → U.</p>
          <p>Step 2: Each letter moves forward by one position.</p>
          <p>Step 3: Apply the same rule to DOG: D → E, O → P, G → H.</p>
          <p><strong>Answer: EPH</strong></p>

          <h3>Example 2: Reverse Word Coding</h3>
          <p><strong>Question:</strong> If APPLE is coded as ELPPA, how is MANGO coded?</p>
          <p>Step 1: Observe that APPLE is written backwards.</p>
          <p>Step 2: Reverse the letters of MANGO.</p>
          <p><strong>Answer: OGNAM</strong></p>

          <h3>Example 3: Alphabet Position Coding</h3>
          <p><strong>Question:</strong> If A = 1, B = 2, C = 3, what is the value of BAD?</p>
          <p>Step 1: Find each letter's alphabet position: B = 2, A = 1, D = 4.</p>
          <p>Step 2: Add the values: 2 + 1 + 4 = 7.</p>
          <p><strong>Answer: 7</strong></p>

          <h2>Practice Questions</h2>
          <p>
            Test your understanding by answering these 10 Coding and
            Decoding questions. Identify the coding rule before selecting
            your answer.
          </p>
          <PracticeSection questions={codingDecodingQuestions} />
        </>
      )}

      {/* BLOOD RELATIONS */}
      {topicSlug === 'blood-relations' && (
        <>
          <h2>Important Concepts</h2>

          <h3>1. Family Relationships</h3>
          <p>
            Understand how family members are connected to each other.
            Common relationships include father, mother, son, daughter,
            brother and sister.
          </p>

          <h3>2. Paternal Relationships</h3>
          <p>
            Paternal relationships refer to family members from the
            father's side.
          </p>
          <p><strong>Examples:</strong> Paternal uncle, paternal aunt and grandfather.</p>

          <h3>3. Maternal Relationships</h3>
          <p>
            Maternal relationships refer to family members from the
            mother's side.
          </p>
          <p><strong>Examples:</strong> Maternal uncle, maternal aunt and grandfather.</p>

          <h3>4. Generation Identification</h3>
          <p>
            Identify whether a person belongs to the same generation,
            previous generation or next generation.
          </p>

          <h3>5. Family Tree Method</h3>
          <p>
            Draw a simple family tree to understand complex relationships.
            Connect parents, children and siblings step by step.
          </p>

          <h2>Solved Examples</h2>

          <h3>Example 1</h3>
          <p><strong>Question:</strong> A is the father of B. B is the sister of C. How is A related to C?</p>
          <p>Step 1: A is the father of B.</p>
          <p>Step 2: B and C are siblings.</p>
          <p>Step 3: A is also C's father.</p>
          <p><strong>Answer: Father</strong></p>

          <h3>Example 2</h3>
          <p><strong>Question:</strong> P is the mother of Q. Q is the brother of R. How is P related to R?</p>
          <p>Step 1: P is Q's mother.</p>
          <p>Step 2: Q and R are siblings.</p>
          <p>Step 3: P is also R's mother.</p>
          <p><strong>Answer: Mother</strong></p>

          <h3>Example 3</h3>
          <p><strong>Question:</strong> A is the brother of B. B is the mother of C. How is A related to C?</p>
          <p>Step 1: B is C's mother.</p>
          <p>Step 2: A is B's brother.</p>
          <p>Step 3: Mother's brother is called an uncle.</p>
          <p><strong>Answer: Uncle</strong></p>

          <h2>Practice Questions</h2>
          <p>
            Answer these 10 Blood Relations questions.
            Read each relationship carefully before choosing an answer.
          </p>
          <PracticeSection questions={bloodRelationsQuestions} />
        </>
      )}

            {/* OTHER LOGICAL REASONING TOPICS */}
      {topicSlug !== 'number-series' &&
        topicSlug !== 'alphabet-series' &&
        topicSlug !== 'coding-decoding' &&
        topicSlug !== 'blood-relations' &&
        topicSlug !== 'direction-sense' && 
        topicSlug !== 'seating-arrangement' &&
        topicSlug !== 'ranking-order' &&
        topicSlug !== 'analogy' &&
        topicSlug !== 'classification' &&
        topicSlug !== 'syllogism' &&
        topicSlug !== 'statement-conclusion' &&
        topicSlug !== 'puzzles' && (
          <>
            <h2>Important Concepts</h2>
            <p>
              Learn the important rules and techniques related to {topic}.
              Understand each concept before moving to the examples.
            </p>

            <h2>Solved Examples</h2>
            <p>Solved examples for {topic} will be added here.</p>

            <h2>Practice Questions</h2>
            <p>Practice questions for {topic} will be added here.</p>
          </>
        )}
              {/* DIRECTION SENSE */}
      {topicSlug === 'direction-sense' && (
        <>
          <h2>Introduction to Direction Sense</h2>
          <p>
            Direction Sense questions test your ability to understand
            directions and track movement from a starting point.
            The four main directions are North, South, East and West.
          </p>

          <h2>Important Concepts</h2>

          <h3>1. Four Main Directions</h3>
          <p>North is opposite to South. East is opposite to West.</p>

          <h3>2. Turning Directions</h3>
          <ul>
            <li>Facing North: Right = East, Left = West.</li>
            <li>Facing South: Right = West, Left = East.</li>
            <li>Facing East: Right = South, Left = North.</li>
            <li>Facing West: Right = North, Left = South.</li>
          </ul>

          <h3>3. Opposite Directions</h3>
          <p>
            North and South are opposite directions.
            East and West are opposite directions.
          </p>

          <h3>4. Distance Calculation</h3>
          <p>
            When a person moves in opposite directions, subtract
            the distances to find the remaining distance.
          </p>

          <h3>5. Shortest Distance</h3>
          <p>
            When movement happens in two perpendicular directions,
            use Pythagoras theorem.
          </p>
          <p><strong>Formula:</strong> Distance = √(Horizontal² + Vertical²)</p>

          <h2>Direction Diagram</h2>
          <pre>
{`             North
               ↑
               |
West  ← -------+------- → East
               |
               ↓
             South`}
          </pre>

          <h2>Solved Examples</h2>

          <h3>Example 1: Opposite Direction</h3>
          <p>
            <strong>Question:</strong> A person walks 5 km north
            and then 3 km south. How far is the person from the
            starting point?
          </p>
          <p>Step 1: The person walks 5 km north.</p>
          <p>Step 2: The person walks 3 km south.</p>
          <p>Step 3: Subtract 3 from 5.</p>
          <p><strong>Answer: 2 km north.</strong></p>

          <h3>Example 2: Turning Direction</h3>
          <p>
            <strong>Question:</strong> A person faces North and
            turns right. Which direction is the person facing?
          </p>
          <p>Step 1: The person is facing North.</p>
          <p>Step 2: A right turn from North points towards East.</p>
          <p><strong>Answer: East.</strong></p>

          <h3>Example 3: Shortest Distance</h3>
          <p>
            <strong>Question:</strong> A person walks 3 km north
            and then 4 km east. Find the shortest distance from
            the starting point.
          </p>
          <p>Step 1: Horizontal distance = 4 km.</p>
          <p>Step 2: Vertical distance = 3 km.</p>
          <p>Step 3: Apply Pythagoras theorem.</p>
          <p>Distance = √(3² + 4²) = √25 = 5 km.</p>
          <p><strong>Answer: 5 km.</strong></p>

          <h2>Practice Questions</h2>
          <p>
            Test your understanding by answering these 10
            Direction Sense questions.
          </p>

          <PracticeSection questions={directionSenseQuestions} />
        </>
      )}
            {/* SEATING ARRANGEMENT */}
      {topicSlug === 'seating-arrangement' && (
        <>
          <h2>Introduction to Seating Arrangement</h2>
          <p>
            Seating Arrangement questions test your ability to arrange
            people based on given conditions. You need to understand
            positions, directions and relationships between people.
          </p>

          <h2>Important Concepts</h2>

          <h3>1. Linear Arrangement</h3>
          <p>
            People are arranged in a straight line, either facing
            north or south.
          </p>

          <h3>2. Circular Arrangement</h3>
          <p>
            People are arranged around a circular table. They may
            face towards the centre or away from the centre.
          </p>

          <h3>3. Position Identification</h3>
          <p>
            Identify the left end, right end, middle position,
            and positions between two people.
          </p>

          <h3>4. Immediate Neighbours</h3>
          <p>
            People sitting directly next to each other are called
            immediate neighbours.
          </p>

          <h3>5. Facing Direction</h3>
          <p>
            When a person faces North, their right is East and
            their left is West. When facing South, these directions
            are reversed.
          </p>

          <h2>Linear Arrangement Diagram</h2>
          <pre>
{`Left End                         Right End
   A        B        C        D        E
   |        |        |        |        |
  1st      2nd      3rd      4th      5th`}
          </pre>

          <h2>Solved Examples</h2>

          <h3>Example 1: Middle Position</h3>
          <p>
            <strong>Question:</strong> Five people A, B, C, D and E
            sit in a row. Who occupies the middle position?
          </p>
          <p>Step 1: Total people = 5.</p>
          <p>Step 2: Middle position = (5 + 1) / 2 = 3.</p>
          <p><strong>Answer: Third position.</strong></p>

          <h3>Example 2: Left and Right Order</h3>
          <p>
            <strong>Question:</strong> P sits to the left of Q.
            Q sits to the left of R. Find their order.
          </p>
          <p>Step 1: P is before Q.</p>
          <p>Step 2: Q is before R.</p>
          <p><strong>Answer: P - Q - R.</strong></p>

          <h3>Example 3: Position from the Opposite End</h3>
          <p>
            <strong>Question:</strong> Eight people sit in a row.
            Find the position from the left of someone sitting
            third from the right.
          </p>
          <p>Step 1: Total people = 8.</p>
          <p>Step 2: Position from left = 8 - 3 + 1.</p>
          <p><strong>Answer: Sixth position.</strong></p>

          <h2>Practice Questions</h2>
          <p>
            Test your understanding with these 10 Seating Arrangement
            questions.
          </p>

          <PracticeSection questions={seatingArrangementQuestions} />
        </>
      )}
            {/* RANKING AND ORDER */}
      {topicSlug === 'ranking-order' && (
        <>
          <h2>Introduction to Ranking and Order</h2>
          <p>
            Ranking and Order questions test your ability to identify
            the position of a person or object based on height, marks,
            age, race position or other comparisons.
          </p>

          <h2>Important Concepts</h2>

          <h3>1. Rank from Top and Bottom</h3>
          <p>
            A person's position can be calculated from either end
            of a row or list.
          </p>

          <h3>2. Rank from Left and Right</h3>
          <p>
            Identify a person's position when people are arranged
            in a horizontal row.
          </p>

          <h3>3. Total Number of People</h3>
          <p>
            When the same person's positions from opposite ends
            are known, use:
          </p>
          <p><strong>Total = Rank from left + Rank from right - 1</strong></p>

          <h3>4. Finding the Opposite Rank</h3>
          <p>
            <strong>Opposite rank = Total - Given rank + 1</strong>
          </p>

          <h3>5. Comparison and Ordering</h3>
          <p>
            Arrange people according to height, age, marks or
            performance using the given conditions.
          </p>

          <h2>Solved Examples</h2>

          <h3>Example 1: Rank from Bottom</h3>
          <p>
            <strong>Question:</strong> Ravi is 5th from the top
            in a class of 30 students. Find his rank from the bottom.
          </p>
          <p>Step 1: Total students = 30.</p>
          <p>Step 2: Rank from bottom = 30 - 5 + 1.</p>
          <p><strong>Answer: 26th.</strong></p>

          <h3>Example 2: Total Number of Students</h3>
          <p>
            <strong>Question:</strong> A student is 8th from the left
            and 12th from the right. Find the total number of students.
          </p>
          <p>Step 1: Left rank = 8.</p>
          <p>Step 2: Right rank = 12.</p>
          <p>Step 3: Total = 8 + 12 - 1.</p>
          <p><strong>Answer: 19 students.</strong></p>

          <h3>Example 3: Comparison</h3>
          <p>
            <strong>Question:</strong> A is taller than B.
            B is taller than C. Who is the shortest?
          </p>
          <p>Step 1: A is taller than B.</p>
          <p>Step 2: B is taller than C.</p>
          <p>Step 3: Order is A, B, C from tallest to shortest.</p>
          <p><strong>Answer: C.</strong></p>

          <h2>Practice Questions</h2>
          <p>
            Test your understanding with these 10 Ranking and Order
            questions.
          </p>

          <PracticeSection questions={rankingOrderQuestions} />
        </>
      )}
            {/* ANALOGY */}
      {topicSlug === 'analogy' && (
        <>
          <h2>Introduction to Analogy</h2>
          <p>
            Analogy questions test your ability to identify relationships
            between two words, numbers, letters or objects. You must find
            the same relationship in another pair.
          </p>

          <h2>Important Concepts</h2>

          <h3>1. Word Relationship</h3>
          <p>
            Identify how two words are connected.
            Example: Bird : Fly :: Fish : Swim.
          </p>

          <h3>2. Synonym Relationship</h3>
          <p>
            Identify words with similar meanings.
            Example: Happy : Joyful.
          </p>

          <h3>3. Antonym Relationship</h3>
          <p>
            Identify words with opposite meanings.
            Example: Hot : Cold.
          </p>

          <h3>4. Object and Function</h3>
          <p>
            Identify an object and its purpose.
            Example: Pen : Write.
          </p>

          <h3>5. Number Analogy</h3>
          <p>
            Find the mathematical relationship between numbers.
            Example: 2 : 4 :: 5 : 10.
          </p>

          <h3>6. Alphabet Analogy</h3>
          <p>
            Identify the relationship between alphabet positions.
            Example: ABC : DEF :: GHI : JKL.
          </p>

          <h2>Solved Examples</h2>

          <h3>Example 1: Object and Function</h3>
          <p>
            <strong>Question:</strong> Pen : Write :: Knife : ?
          </p>
          <p>Step 1: A pen is used for writing.</p>
          <p>Step 2: Identify the purpose of a knife.</p>
          <p><strong>Answer: Cut.</strong></p>

          <h3>Example 2: Young One Relationship</h3>
          <p>
            <strong>Question:</strong> Puppy : Dog :: Kitten : ?
          </p>
          <p>Step 1: A puppy is a young dog.</p>
          <p>Step 2: A kitten is a young cat.</p>
          <p><strong>Answer: Cat.</strong></p>

          <h3>Example 3: Number Relationship</h3>
          <p>
            <strong>Question:</strong> 2 : 4 :: 5 : ?
          </p>
          <p>Step 1: 2 × 2 = 4.</p>
          <p>Step 2: Apply the same rule to 5.</p>
          <p>5 × 2 = 10.</p>
          <p><strong>Answer: 10.</strong></p>

          <h2>Practice Questions</h2>
          <p>
            Test your understanding with these 10 Analogy questions.
          </p>

          <PracticeSection questions={analogyQuestions} />
        </>
      )}
            {/* CLASSIFICATION */}
      {topicSlug === 'classification' && (
        <>
          <h2>Introduction to Classification</h2>
          <p>
            Classification questions test your ability to identify
            similarities and differences between words, numbers,
            letters and objects. You must find the item that does
            not belong to the given group.
          </p>

          <h2>Important Concepts</h2>

          <h3>1. Word Classification</h3>
          <p>
            Identify the word that belongs to a different category.
            Example: Apple, Mango, Banana, Carrot.
          </p>

          <h3>2. Number Classification</h3>
          <p>
            Identify numbers based on properties such as even,
            odd, prime, composite and perfect squares.
          </p>

          <h3>3. Alphabet Classification</h3>
          <p>
            Find letters that follow a different alphabetical pattern.
          </p>

          <h3>4. General Knowledge Classification</h3>
          <p>
            Group objects based on their categories, uses or properties.
          </p>

          <h3>5. Shape Classification</h3>
          <p>
            Identify shapes based on their sides, angles and properties.
          </p>

          <h2>Solved Examples</h2>

          <h3>Example 1: Word Classification</h3>
          <p>
            <strong>Question:</strong> Apple, Mango, Banana, Carrot.
            Find the odd one out.
          </p>
          <p>Step 1: Apple, Mango and Banana are fruits.</p>
          <p>Step 2: Carrot is a vegetable.</p>
          <p><strong>Answer: Carrot.</strong></p>

          <h3>Example 2: Number Classification</h3>
          <p>
            <strong>Question:</strong> 2, 4, 6, 9. Find the odd one out.
          </p>
          <p>Step 1: 2, 4 and 6 are even numbers.</p>
          <p>Step 2: 9 is an odd number.</p>
          <p><strong>Answer: 9.</strong></p>

          <h3>Example 3: Shape Classification</h3>
          <p>
            <strong>Question:</strong> Square, Rectangle, Triangle,
            Circle. Find the odd one out.
          </p>
          <p>Step 1: Square, Rectangle and Triangle have straight sides.</p>
          <p>Step 2: A circle has no straight sides.</p>
          <p><strong>Answer: Circle.</strong></p>

          <h2>Practice Questions</h2>
          <p>
            Test your understanding with these 10 Classification questions.
          </p>

          <PracticeSection questions={classificationQuestions} />
        </>
      )}
            {/* SYLLOGISM */}
      {topicSlug === 'syllogism' && (
        <>
          <h2>Introduction to Syllogism</h2>
          <p>
            Syllogism questions test your logical thinking. You are given
            two or more statements and must decide whether a conclusion
            logically follows from those statements.
          </p>

          <h2>Important Concepts</h2>

          <h3>1. All</h3>
          <p>
            Example: All cats are animals. This means every cat belongs
            to the group of animals.
          </p>

          <h3>2. Some</h3>
          <p>
            Example: Some students are athletes. This means at least
            one student is an athlete.
          </p>

          <h3>3. No</h3>
          <p>
            Example: No birds are mammals. This means birds and mammals
            have no members in common.
          </p>

          <h3>4. Venn Diagram Method</h3>
          <p>
            Use circles to represent groups. Place smaller groups inside
            larger groups and separate groups when the statements say
            there is no connection.
          </p>

          <h2>Rules to Remember</h2>
          <ul>
            <li>Accept only information given in the statements.</li>
            <li>Do not use your personal knowledge.</li>
            <li>A conclusion must follow definitely, not just possibly.</li>
            <li>When a relationship is uncertain, choose Cannot be determined.</li>
          </ul>

          <h2>Solved Examples</h2>

          <h3>Example 1</h3>
          <p><strong>Statements:</strong> All cats are animals. All animals are living beings.</p>
          <p><strong>Conclusion:</strong> All cats are living beings.</p>
          <p><strong>Answer: True.</strong> Cats belong to animals, and animals belong to living beings.</p>

          <h3>Example 2</h3>
          <p><strong>Statements:</strong> All roses are flowers. Some flowers are red.</p>
          <p><strong>Conclusion:</strong> All roses are red.</p>
          <p><strong>Answer: Cannot be determined.</strong> The statements do not confirm that all roses are red.</p>

          <h3>Example 3</h3>
          <p><strong>Statements:</strong> No birds are mammals. All sparrows are birds.</p>
          <p><strong>Conclusion:</strong> No sparrows are mammals.</p>
          <p><strong>Answer: True.</strong> Sparrows are birds, and birds are not mammals.</p>

          <h2>Practice Questions</h2>
          <p>Test your understanding with these 10 Syllogism questions.</p>

          <PracticeSection questions={syllogismQuestions} />
        </>
      )}
            {/* STATEMENT AND CONCLUSION */}
      {topicSlug === 'statement-conclusion' && (
        <>
          <h2>Introduction to Statement and Conclusion</h2>
          <p>
            These questions test your ability to understand a given
            statement and identify which conclusions logically follow
            from the information provided.
          </p>

          <h2>Important Concepts</h2>

          <h3>1. Understand the Statement</h3>
          <p>
            Read the statement carefully and identify its main message.
            Do not add information that is not given.
          </p>

          <h3>2. Identify the Conclusion</h3>
          <p>
            A conclusion is an idea that can be logically derived
            from the given statement.
          </p>

          <h3>3. Avoid Personal Assumptions</h3>
          <p>
            Use only the information provided in the statement.
            Your personal knowledge or beliefs should not affect
            your answer.
          </p>

          <h3>4. Necessary and Possible Conclusions</h3>
          <p>
            A conclusion must follow logically from the statement.
            Something that is merely possible is not necessarily
            a valid conclusion.
          </p>

          <h2>Rules to Remember</h2>
          <ul>
            <li>Read every statement carefully.</li>
            <li>Identify the main idea.</li>
            <li>Do not make assumptions.</li>
            <li>Check whether the conclusion is definitely supported.</li>
            <li>Reject conclusions that introduce unrelated information.</li>
          </ul>

          <h2>Solved Examples</h2>

          <h3>Example 1</h3>
          <p>
            <strong>Statement:</strong> The library will remain closed on Sunday.
          </p>
          <p>
            <strong>Conclusion:</strong> The library will not provide
            normal services on Sunday.
          </p>
          <p><strong>Answer: Conclusion follows.</strong></p>

          <h3>Example 2</h3>
          <p>
            <strong>Statement:</strong> Some students participated in
            the science exhibition.
          </p>
          <p>
            <strong>Conclusion:</strong> All students participated
            in the exhibition.
          </p>
          <p>
            <strong>Answer: Conclusion does not follow.</strong>
            The statement says only some students participated.
          </p>

          <h3>Example 3</h3>
          <p>
            <strong>Statement:</strong> The price of petrol has increased.
          </p>
          <p>
            <strong>Conclusion:</strong> The price of diesel has also increased.
          </p>
          <p>
            <strong>Answer: Cannot be determined.</strong>
            The statement gives no information about diesel.
          </p>

          <h2>Practice Questions</h2>
          <p>
            Test your understanding with these 10 Statement and
            Conclusion questions.
          </p>

          <PracticeSection questions={statementConclusionQuestions} />
        </>
      )}
            {/* PUZZLES */}
      {topicSlug === 'puzzles' && (
        <>
          <h2>Introduction to Puzzles</h2>
          <p>
            Puzzle questions test logical thinking, analytical skills
            and problem-solving ability. You must arrange information
            using the conditions given in the question.
          </p>

          <h2>Important Concepts</h2>

          <h3>1. Linear Arrangement</h3>
          <p>
            Arrange people or objects in a straight line using
            left, right, before and after conditions.
          </p>

          <h3>2. Circular Arrangement</h3>
          <p>
            Arrange people around a circle by understanding
            clockwise and anticlockwise directions.
          </p>

          <h3>3. Ranking Puzzles</h3>
          <p>
            Compare people based on height, age, marks or rank.
          </p>

          <h3>4. Comparison Puzzles</h3>
          <p>
            Compare objects or people using conditions such as
            heavier, lighter, older, younger, taller or shorter.
          </p>

          <h3>5. Direction-Based Puzzles</h3>
          <p>
            Track movements and directions to identify the final position.
          </p>

          <h2>Problem-Solving Techniques</h2>
          <ul>
            <li>Read all conditions carefully.</li>
            <li>Identify the people or objects involved.</li>
            <li>Draw a table or diagram.</li>
            <li>Apply each condition one by one.</li>
            <li>Verify the final arrangement against every condition.</li>
          </ul>

          <h2>Solved Examples</h2>

          <h3>Example 1: Height Comparison</h3>
          <p>
            <strong>Question:</strong> Ravi is taller than Kumar.
            Kumar is taller than Mani. Who is the shortest?
          </p>
          <p>Step 1: Ravi is taller than Kumar.</p>
          <p>Step 2: Kumar is taller than Mani.</p>
          <p>Step 3: Order: Ravi, Kumar, Mani.</p>
          <p><strong>Answer: Mani.</strong></p>

          <h3>Example 2: Book Arrangement</h3>
          <p>
            <strong>Question:</strong> W comes before X, X comes
            before Y, and Y comes before Z. Which book comes last?
          </p>
          <p>Step 1: Arrange the books using the given conditions.</p>
          <p>Step 2: W → X → Y → Z.</p>
          <p><strong>Answer: Z.</strong></p>

          <h3>Example 3: Handshake Puzzle</h3>
          <p>
            <strong>Question:</strong> Six people shake hands with
            every other person exactly once. Find the total handshakes.
          </p>
          <p>Formula: n × (n - 1) / 2</p>
          <p>Calculation: 6 × 5 / 2 = 15.</p>
          <p><strong>Answer: 15 handshakes.</strong></p>

          <h2>Practice Questions</h2>
          <p>
            Test your understanding with these 10 Puzzle questions.
          </p>

          <PracticeSection questions={puzzleQuestions} />
        </>
      )}
    </LearningLayout>
  )
}

export default LogicalReasoningLesson
