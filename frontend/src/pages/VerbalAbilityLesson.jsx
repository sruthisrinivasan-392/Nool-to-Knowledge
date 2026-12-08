
import { useParams } from 'react-router-dom'
import LearningLayout from '../components/LearningLayout'
import PracticeSection from '../components/PracticeSection'
import { verbalAbilityTopics } from './VerbalAbility'

import {
  vocabularyQuestions,
  synonymsQuestions,
  antonymsQuestions,
  oneWordSubstitutionQuestions,
  idiomsPhrasesQuestions,
  sentenceCompletionQuestions,
  errorSpottingQuestions,
  sentenceImprovementQuestions,
  paraJumblesQuestions,
  readingComprehensionQuestions,
  activePassiveVoiceQuestions,
  directIndirectSpeechQuestions
} from '../data/verbalAbilityQuestions'

function VerbalAbilityLesson() {
  const { topicSlug } = useParams()

  const selectedTopic = verbalAbilityTopics.find(
    (item) => item.path.endsWith(topicSlug)
  )

  return (
    <LearningLayout
      title={selectedTopic ? selectedTopic.title : 'Verbal Ability'}
      subjectName="Verbal Ability"
      topics={verbalAbilityTopics}
      progressKey="nool to knowledge-verbal-ability-progress"
    >
      
<div className="lesson-content">
  {topicSlug === 'vocabulary' && (
    <>
      <h2>Introduction to Vocabulary</h2>
      <p>
        Vocabulary refers to the collection of words a person knows
        and uses while speaking, reading and writing. A strong
        vocabulary helps you communicate clearly and perform better
        in placement examinations and interviews.
      </p>

      <h2>Important Concepts</h2>
      <ul>
        <li>Learn the meaning of new words.</li>
        <li>Understand how words are used in sentences.</li>
        <li>Learn word roots, prefixes and suffixes.</li>
        <li>Practice using new words in daily communication.</li>
      </ul>

      <h2>Types of Vocabulary</h2>
      <ul>
        <li><strong>Synonyms:</strong> Words with similar meanings.</li>
        <li><strong>Antonyms:</strong> Words with opposite meanings.</li>
        <li><strong>Homophones:</strong> Words that sound alike but have different meanings.</li>
        <li><strong>One Word Substitution:</strong> A single word used to express a longer phrase.</li>
      </ul>

      <h2>Solved Examples</h2>
      <p><strong>Example 1:</strong> What does "Diligent" mean?</p>
      <p><strong>Answer:</strong> Hardworking.</p>

      <p><strong>Example 2:</strong> What does "Fragile" mean?</p>
      <p><strong>Answer:</strong> Easily broken.</p>

      <h2>Practice Questions</h2>
      <PracticeSection questions={vocabularyQuestions} />
    </>
  )}

  {topicSlug === 'synonyms' && (
    <>
      <h2>Introduction to Synonyms</h2>
      <p>
        Synonyms are words that have the same or nearly the same
        meaning. Learning synonyms improves vocabulary and helps
        you choose suitable words while speaking and writing.
      </p>

      <h2>Important Concepts</h2>
      <ul>
        <li>Synonyms have similar meanings.</li>
        <li>Some words have multiple synonyms depending on context.</li>
        <li>Choose a synonym that fits the sentence correctly.</li>
        <li>Practice common synonyms asked in placement tests.</li>
      </ul>

      <h2>Common Synonyms</h2>
      <ul>
        <li>Happy – Joyful</li>
        <li>Brave – Courageous</li>
        <li>Begin – Start</li>
        <li>Rapid – Quick</li>
        <li>Assist – Help</li>
      </ul>

      <h2>Solved Examples</h2>
      <p><strong>Example 1:</strong> Choose the synonym of "Intelligent".</p>
      <p><strong>Answer:</strong> Clever.</p>

      <p><strong>Example 2:</strong> Choose the synonym of "Difficult".</p>
      <p><strong>Answer:</strong> Hard.</p>

      <h2>Practice Questions</h2>
      <PracticeSection questions={synonymsQuestions} />
    </>
  )}

  {topicSlug === 'antonyms' && (
    <>
      <h2>Introduction to Antonyms</h2>
      <p>
        Antonyms are words that have opposite meanings.
        Understanding antonyms improves vocabulary and helps
        you identify opposite words in placement examinations.
      </p>

      <h2>Important Concepts</h2>
      <ul>
        <li>Antonyms express opposite meanings.</li>
        <li>Some words have more than one opposite depending on context.</li>
        <li>Understand the meaning of a word before selecting its antonym.</li>
        <li>Practice commonly asked opposite-word questions.</li>
      </ul>

      <h2>Common Antonyms</h2>
      <ul>
        <li>Happy – Sad</li>
        <li>Brave – Cowardly</li>
        <li>Ancient – Modern</li>
        <li>Expand – Contract</li>
        <li>Victory – Defeat</li>
        <li>Permanent – Temporary</li>
      </ul>

      <h2>Solved Examples</h2>
      <p><strong>Example 1:</strong> What is the antonym of "Generous"?</p>
      <p><strong>Answer:</strong> Selfish.</p>

      <p><strong>Example 2:</strong> What is the antonym of "Increase"?</p>
      <p><strong>Answer:</strong> Decrease.</p>

      <h2>Practice Questions</h2>
      <PracticeSection questions={antonymsQuestions} />
    </>
  )}

  {topicSlug === 'one-word-substitution' && (
    <>
      <h2>Introduction to One Word Substitution</h2>
      <p>
        One Word Substitution means replacing a group of words or
        a long description with a single meaningful word. It helps
        improve vocabulary and is commonly asked in placement
        aptitude and verbal ability tests.
      </p>

      <h2>Important Concepts</h2>
      <ul>
        <li>Understand the complete meaning of the given phrase.</li>
        <li>Identify the single word that represents the phrase.</li>
        <li>Learn commonly used one-word substitutions.</li>
        <li>Practice spelling and correct word usage.</li>
      </ul>

      <h2>Common One Word Substitutions</h2>
      <ul>
        <li>A person who writes poems – Poet</li>
        <li>A person who cannot read or write – Illiterate</li>
        <li>A person who speaks many languages – Polyglot</li>
        <li>A place where books are kept – Library</li>
        <li>A person who studies stars and planets – Astronomer</li>
        <li>A person who loves mankind – Philanthropist</li>
      </ul>

      <h2>Solved Examples</h2>
      <p>
        <strong>Example 1:</strong> A person who looks at the bright
        side of things.
      </p>
      <p><strong>Answer:</strong> Optimist.</p>

      <p>
        <strong>Example 2:</strong> Something that cannot be avoided.
      </p>
      <p><strong>Answer:</strong> Inevitable.</p>

      <h2>Practice Questions</h2>
      <PracticeSection questions={oneWordSubstitutionQuestions} />
    </>
  )}

  {topicSlug === 'idioms-phrases' && (
    <>
      <h2>Introduction to Idioms and Phrases</h2>
      <p>
        Idioms are expressions whose meanings are different from
        the literal meanings of their individual words. They make
        communication more interesting and are commonly tested
        in verbal ability examinations.
      </p>

      <h2>Important Concepts</h2>
      <ul>
        <li>Learn the meaning of commonly used idioms.</li>
        <li>Understand the context in which an idiom is used.</li>
        <li>Do not interpret idioms only by their literal meanings.</li>
        <li>Practice using idioms in sentences.</li>
      </ul>

      <h2>Common Idioms and Their Meanings</h2>
      <ul>
        <li>A piece of cake – Something very easy.</li>
        <li>Once in a blue moon – Very rarely.</li>
        <li>Break the ice – Start a conversation.</li>
        <li>Hit the nail on the head – Say exactly the right thing.</li>
        <li>Under the weather – Feeling unwell.</li>
        <li>Spill the beans – Reveal a secret.</li>
        <li>Burn the midnight oil – Work late at night.</li>
      </ul>

      <h2>Solved Examples</h2>
      <p>
        <strong>Example 1:</strong> What does "Cost an arm and a leg" mean?
      </p>
      <p><strong>Answer:</strong> Something very expensive.</p>

      <p>
        <strong>Example 2:</strong> What does "Keep an eye on" mean?
      </p>
      <p><strong>Answer:</strong> Watch carefully.</p>

      <h2>Practice Questions</h2>
      <PracticeSection questions={idiomsPhrasesQuestions} />
    </>
  )}

  {topicSlug === 'sentence-completion' && (
    <>
      <h2>Introduction to Sentence Completion</h2>
      <p>
        Sentence Completion questions test your ability to choose
        the most suitable word or phrase to complete a sentence.
        These questions evaluate grammar, vocabulary and
        understanding of sentence meaning.
      </p>

      <h2>Important Concepts</h2>
      <ul>
        <li>Read the complete sentence before selecting an answer.</li>
        <li>Understand the meaning and context of the sentence.</li>
        <li>Check subject-verb agreement.</li>
        <li>Identify the correct tense.</li>
        <li>Pay attention to articles and prepositions.</li>
      </ul>

      <h2>Common Grammar Rules</h2>
      <ul>
        <li>He, She, It – Use singular verbs in the simple present tense.</li>
        <li>I, We, You, They – Use plural verb forms in the simple present tense.</li>
        <li>Use "for" to describe a duration of time.</li>
        <li>Use "since" to describe a starting point in time.</li>
        <li>Use "interested in" and "good at" correctly.</li>
      </ul>

      <h2>Solved Examples</h2>
      <p><strong>Example 1:</strong> She _____ to college every day.</p>
      <p><strong>Answer:</strong> goes.</p>

      <p><strong>Example 2:</strong> He is good _____ mathematics.</p>
      <p><strong>Answer:</strong> at.</p>

      <h2>Practice Questions</h2>
      <PracticeSection questions={sentenceCompletionQuestions} />
    </>
  )}

  {topicSlug === 'error-spotting' && (
    <>
      <h2>Introduction to Error Spotting</h2>
      <p>
        Error Spotting questions test your ability to identify
        grammatical mistakes in sentences. These questions are
        common in placement examinations and competitive tests.
      </p>

      <h2>Important Concepts</h2>
      <ul>
        <li>Subject-verb agreement.</li>
        <li>Correct use of tenses.</li>
        <li>Articles: a, an and the.</li>
        <li>Prepositions: in, on, at, for and since.</li>
        <li>Pronoun usage.</li>
        <li>Singular and plural forms.</li>
      </ul>

      <h2>Common Grammar Errors</h2>
      <ul>
        <li>Incorrect: He do not like coffee.</li>
        <li>Correct: He does not like coffee.</li>
        <li>Incorrect: She is a engineer.</li>
        <li>Correct: She is an engineer.</li>
        <li>Incorrect: The news are interesting.</li>
        <li>Correct: The news is interesting.</li>
      </ul>

      <h2>Solved Examples</h2>
      <p>
        <strong>Example 1:</strong> Identify the error: "She have a
        beautiful dress."
      </p>
      <p>
        <strong>Answer:</strong> "Have" should be replaced with "has".
      </p>

      <p>
        <strong>Example 2:</strong> Identify the error: "I am good in
        English."
      </p>
      <p>
        <strong>Answer:</strong> "In" should be replaced with "at".
      </p>

      <h2>Practice Questions</h2>
      <PracticeSection questions={errorSpottingQuestions} />
    </>
  )}

  {topicSlug === 'sentence-improvement' && (
    <>
      <h2>Introduction to Sentence Improvement</h2>
      <p>
        Sentence Improvement questions test your ability to identify
        grammatically correct and meaningful sentence structures.
        You must choose the best replacement for the highlighted
        or incorrect part of a sentence.
      </p>

      <h2>Important Concepts</h2>
      <ul>
        <li>Correct sentence structure.</li>
        <li>Subject-verb agreement.</li>
        <li>Correct tense usage.</li>
        <li>Articles and prepositions.</li>
        <li>Comparative and superlative forms.</li>
        <li>Conjunctions and conditional sentences.</li>
      </ul>

      <h2>Common Sentence Improvements</h2>
      <ul>
        <li>Incorrect: He do not know the answer.</li>
        <li>Correct: He does not know the answer.</li>
        <li>Incorrect: I prefer tea than coffee.</li>
        <li>Correct: I prefer tea to coffee.</li>
        <li>Incorrect: She is senior than me.</li>
        <li>Correct: She is senior to me.</li>
      </ul>

      <h2>Solved Examples</h2>
      <p>
        <strong>Example 1:</strong> Improve the sentence:
        "Each of the students have a book."
      </p>
      <p>
        <strong>Answer:</strong> Each of the students has a book.
      </p>

      <p>
        <strong>Example 2:</strong> Improve the sentence:
        "The news are interesting."
      </p>
      <p>
        <strong>Answer:</strong> The news is interesting.
      </p>

      <h2>Practice Questions</h2>
      <PracticeSection questions={sentenceImprovementQuestions} />
    </>
  )}

  {topicSlug === 'para-jumbles' && (
    <>
      <h2>Introduction to Para Jumbles</h2>
      <p>
        Para Jumbles are questions in which a group of sentences
        is given in a random order. You must arrange them to form
        a meaningful and logically connected paragraph.
      </p>

      <h2>Important Concepts</h2>
      <ul>
        <li>Identify the introductory sentence.</li>
        <li>Look for connecting words such as however, therefore and finally.</li>
        <li>Identify pronouns and the nouns they refer to.</li>
        <li>Understand the logical sequence of events.</li>
        <li>Find the concluding sentence.</li>
      </ul>

      <h2>Tips to Solve Para Jumbles</h2>
      <ul>
        <li>Read all sentences carefully before arranging them.</li>
        <li>Find the sentence that introduces the main topic.</li>
        <li>Look for time-related words such as first, next and finally.</li>
        <li>Connect sentences based on their meaning.</li>
        <li>Check whether the final paragraph flows naturally.</li>
      </ul>

      <h2>Solved Example</h2>
      <p>Arrange the following sentences in the correct order:</p>
      <ul>
        <li>A. Finally, she submitted her assignment.</li>
        <li>B. She collected information from different sources.</li>
        <li>C. First, she selected a topic.</li>
        <li>D. Then, she organized the information.</li>
      </ul>

      <p><strong>Correct Order:</strong> C – B – D – A</p>
      <p>
        <strong>Explanation:</strong> First, she selects a topic,
        collects information, organizes it and finally submits
        the assignment.
      </p>

      <h2>Practice Questions</h2>
      <PracticeSection questions={paraJumblesQuestions} />
    </>
  )}

  {topicSlug === 'reading-comprehension' && (
    <>
      <h2>Introduction to Reading Comprehension</h2>
      <p>
        Reading Comprehension tests your ability to read a passage,
        understand its meaning and answer questions based on the
        information provided. It evaluates reading skills,
        vocabulary and logical understanding.
      </p>

      <h2>Important Concepts</h2>
      <ul>
        <li>Main idea – Identify the central message of the passage.</li>
        <li>Supporting details – Find specific information from the passage.</li>
        <li>Inference – Understand ideas that are indirectly suggested.</li>
        <li>Vocabulary – Understand word meanings from context.</li>
        <li>Author's tone – Identify the author's attitude or purpose.</li>
      </ul>

      <h2>Tips to Solve Reading Comprehension</h2>
      <ul>
        <li>Read the questions carefully.</li>
        <li>Read the passage and identify its main idea.</li>
        <li>Look for keywords related to each question.</li>
        <li>Answer using information from the passage.</li>
        <li>Avoid choosing answers based only on personal knowledge.</li>
      </ul>

      <h2>Solved Example</h2>
      <p>
        <strong>Passage:</strong> Regular exercise improves physical
        fitness and supports mental well-being. Walking, cycling
        and swimming are simple activities that people can include
        in their daily routines.
      </p>

      <p><strong>Question:</strong> What is one benefit of exercise?</p>
      <p><strong>Answer:</strong> It supports mental well-being.</p>

      <p>
        <strong>Explanation:</strong> The passage directly mentions
        mental well-being as one of the benefits of regular exercise.
      </p>

      <h2>Practice Questions</h2>
      <PracticeSection questions={readingComprehensionQuestions} />
    </>
  )}

  {topicSlug === 'active-passive-voice' && (
    <>
      <h2>Introduction to Active and Passive Voice</h2>
      <p>
        Voice describes whether the subject performs an action
        or receives the action. English has two main types of voice:
        Active Voice and Passive Voice.
      </p>

      <h2>Types of Voice</h2>

      <h3>1. Active Voice</h3>
      <p>
        In Active Voice, the subject performs the action.
      </p>
      <p><strong>Example:</strong> Ravi writes a letter.</p>

      <h3>2. Passive Voice</h3>
      <p>
        In Passive Voice, the subject receives the action.
      </p>
      <p><strong>Example:</strong> A letter is written by Ravi.</p>

      <h2>Important Rules</h2>
      <ul>
        <li>Identify the subject, verb and object.</li>
        <li>Move the object to the beginning of the passive sentence.</li>
        <li>Use the correct form of the verb "be".</li>
        <li>Use the past participle (V3) of the main verb.</li>
        <li>Use "by" when mentioning the person performing the action, if needed.</li>
      </ul>

      <h2>Common Voice Conversion Formulas</h2>
      <ul>
        <li>Simple Present: am/is/are + V3</li>
        <li>Simple Past: was/were + V3</li>
        <li>Present Continuous: am/is/are + being + V3</li>
        <li>Present Perfect: has/have + been + V3</li>
        <li>Simple Future: will + be + V3</li>
        <li>Modal Verbs: modal + be + V3</li>
      </ul>

      <h2>Solved Examples</h2>
      <p>
        <strong>Example 1:</strong> The teacher teaches English.
      </p>
      <p>
        <strong>Answer:</strong> English is taught by the teacher.
      </p>

      <p>
        <strong>Example 2:</strong> The police arrested the thief.
      </p>
      <p>
        <strong>Answer:</strong> The thief was arrested by the police.
      </p>

      <h2>Practice Questions</h2>
      <PracticeSection questions={activePassiveVoiceQuestions} />
    </>
  )}

  {topicSlug === 'direct-indirect-speech' && (
    <>
      <h2>Introduction to Direct and Indirect Speech</h2>
      <p>
        Direct and Indirect Speech are two ways of reporting what
        someone has said. Direct Speech uses the exact words spoken
        by a person, while Indirect Speech reports the meaning
        without using the exact words.
      </p>

      <h2>Types of Speech</h2>

      <h3>1. Direct Speech</h3>
      <p>
        Direct Speech repeats the exact words of the speaker using
        quotation marks.
      </p>
      <p><strong>Example:</strong> Ravi said, "I am happy."</p>

      <h3>2. Indirect Speech</h3>
      <p>
        Indirect Speech reports what someone said without quotation
        marks.
      </p>
      <p><strong>Example:</strong> Ravi said that he was happy.</p>

      <h2>Important Rules</h2>
      <ul>
        <li>Remove quotation marks when changing into Indirect Speech.</li>
        <li>Use "that" for many reported statements.</li>
        <li>Change pronouns according to the speaker and listener.</li>
        <li>Change tense when the reporting verb is in the past tense, where required.</li>
        <li>Change time and place expressions when necessary.</li>
      </ul>

      <h2>Common Tense Changes</h2>
      <ul>
        <li>Simple Present → Simple Past</li>
        <li>Present Continuous → Past Continuous</li>
        <li>Present Perfect → Past Perfect</li>
        <li>Simple Past → Past Perfect</li>
        <li>Will → Would</li>
        <li>Can → Could</li>
      </ul>

      <h2>Solved Examples</h2>
      <p>
        <strong>Example 1:</strong> She said, "I am studying."
      </p>
      <p>
        <strong>Answer:</strong> She said that she was studying.
      </p>

      <p>
        <strong>Example 2:</strong> He said, "I will help you."
      </p>
      <p>
        <strong>Answer:</strong> He said that he would help me.
      </p>

      <h2>Practice Questions</h2>
      <PracticeSection questions={directIndirectSpeechQuestions} />
    </>
  )}

</div>

    </LearningLayout>
  )
}

export default VerbalAbilityLesson
