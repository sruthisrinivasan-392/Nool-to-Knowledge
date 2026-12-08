
import LearningLayout from '../components/LearningLayout'

export const verbalAbilityTopics = [
  { title: 'Vocabulary', path: '/verbal-ability/vocabulary' },
  { title: 'Synonyms', path: '/verbal-ability/synonyms' },
  { title: 'Antonyms', path: '/verbal-ability/antonyms' },
  { title: 'One Word Substitution', path: '/verbal-ability/one-word-substitution' },
  { title: 'Idioms and Phrases', path: '/verbal-ability/idioms-phrases' },
  { title: 'Sentence Completion', path: '/verbal-ability/sentence-completion' },
  { title: 'Error Spotting', path: '/verbal-ability/error-spotting' },
  { title: 'Sentence Improvement', path: '/verbal-ability/sentence-improvement' },
  { title: 'Para Jumbles', path: '/verbal-ability/para-jumbles' },
  { title: 'Reading Comprehension', path: '/verbal-ability/reading-comprehension' },
  { title: 'Active and Passive Voice', path: '/verbal-ability/active-passive-voice' },
  { title: 'Direct and Indirect Speech', path: '/verbal-ability/direct-indirect-speech' },
]

function VerbalAbility() {
  return (
    <LearningLayout
      title="Verbal Ability Preparation"
      subjectName="Verbal Ability"
      topics={verbalAbilityTopics}
      progressKey="nool to knowledge-verbal-ability-progress"
    >
      <h2>Introduction to Verbal Ability</h2>

      <p>
        Verbal Ability helps you improve your English communication,
        vocabulary, grammar, reading and comprehension skills.
        These skills are important for placement examinations,
        aptitude tests and job interviews.
      </p>

      <h2>Important Concepts</h2>

      <p>
        Learn grammar rules, understand word meanings, improve
        sentence formation and develop effective reading skills.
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

export default VerbalAbility
