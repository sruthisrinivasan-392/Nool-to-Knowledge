
import LearningLayout from '../components/LearningLayout'

export const logicalReasoningTopics = [
  { title: 'Number Series', path: '/logical-reasoning/number-series' },
  { title: 'Alphabet Series', path: '/logical-reasoning/alphabet-series' },
  { title: 'Coding and Decoding', path: '/logical-reasoning/coding-decoding' },
  { title: 'Blood Relations', path: '/logical-reasoning/blood-relations' },
  { title: 'Direction Sense', path: '/logical-reasoning/direction-sense' },
  { title: 'Seating Arrangement', path: '/logical-reasoning/seating-arrangement' },
  { title: 'Ranking and Order', path: '/logical-reasoning/ranking-order' },
  { title: 'Analogy', path: '/logical-reasoning/analogy' },
  { title: 'Classification', path: '/logical-reasoning/classification' },
  { title: 'Syllogism', path: '/logical-reasoning/syllogism' },
  { title: 'Statement and Conclusion', path: '/logical-reasoning/statement-conclusion' },
  { title: 'Puzzles', path: '/logical-reasoning/puzzles' },
]

function LogicalReasoning() {
  return (
    <LearningLayout
      title="Logical Reasoning Preparation"
      subjectName="Logical Reasoning"
      topics={logicalReasoningTopics}
      progressKey="nool to knowledge-logical-reasoning-progress"
    >
      <h2>Introduction</h2>

      <p>
        Welcome to Logical Reasoning Preparation!
        Logical reasoning helps you improve your analytical thinking,
        problem-solving ability and decision-making skills.
      </p>

      <h2>Important Concepts</h2>

      <p>
        Learn different reasoning patterns, understand the logic
        behind each question and develop effective solving techniques.
      </p>

      <h2>Topics Covered</h2>

      <p>
        Explore the 12 topics from the left sidebar.
        Each topic will include basic concepts, solved examples
        and practice questions.
      </p>
    </LearningLayout>
  )
}

export default LogicalReasoning
