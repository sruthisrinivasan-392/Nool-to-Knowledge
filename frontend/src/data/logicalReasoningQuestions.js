
export const numberSeriesQuestions = [
  {
    question: 'Find the next number: 2, 4, 6, 8, ?',
    options: ['9', '10', '12', '14'],
    answer: '10',
    explanation: 'Each number increases by 2. Therefore, 8 + 2 = 10.'
  },
  {
    question: 'Find the next number: 3, 6, 9, 12, ?',
    options: ['13', '14', '15', '18'],
    answer: '15',
    explanation: 'Each number increases by 3. Therefore, 12 + 3 = 15.'
  },
  {
    question: 'Find the next number: 5, 10, 20, 40, ?',
    options: ['45', '60', '80', '100'],
    answer: '80',
    explanation: 'Each number is multiplied by 2. Therefore, 40 × 2 = 80.'
  },
  {
    question: 'Find the next number: 1, 4, 9, 16, ?',
    options: ['20', '25', '30', '36'],
    answer: '25',
    explanation: 'These are square numbers: 1², 2², 3², 4². The next is 5² = 25.'
  },
  {
    question: 'Find the next number: 2, 6, 12, 20, ?',
    options: ['24', '28', '30', '32'],
    answer: '30',
    explanation: 'The differences are 4, 6, 8. The next difference is 10. Therefore, 20 + 10 = 30.'
  },
  {
    question: 'Find the next number: 100, 90, 80, 70, ?',
    options: ['65', '60', '55', '50'],
    answer: '60',
    explanation: 'Each number decreases by 10. Therefore, 70 - 10 = 60.'
  },
  {
    question: 'Find the next number: 1, 2, 4, 8, 16, ?',
    options: ['24', '30', '32', '36'],
    answer: '32',
    explanation: 'Each number is multiplied by 2. Therefore, 16 × 2 = 32.'
  },
  {
    question: 'Find the next number: 7, 14, 21, 28, ?',
    options: ['32', '35', '36', '42'],
    answer: '35',
    explanation: 'Each number increases by 7. Therefore, 28 + 7 = 35.'
  },
  {
    question: 'Find the next number: 1, 1, 2, 3, 5, 8, ?',
    options: ['11', '12', '13', '15'],
    answer: '13',
    explanation: 'Each number is the sum of the previous two numbers. Therefore, 5 + 8 = 13.'
  },
  {
    question: 'Find the next number: 81, 27, 9, 3, ?',
    options: ['0', '1', '2', '6'],
    answer: '1',
    explanation: 'Each number is divided by 3. Therefore, 3 ÷ 3 = 1.'
  }
]

export const alphabetSeriesQuestions = [
  {
    question: 'Find the next letter: A, B, C, D, ?',
    options: ['E', 'F', 'G', 'H'],
    answer: 'E',
    explanation: 'The letters follow alphabetical order. The next letter after D is E.'
  },
  {
    question: 'Find the next letter: A, C, E, G, ?',
    options: ['H', 'I', 'J', 'K'],
    answer: 'I',
    explanation: 'The pattern skips one letter each time: A, C, E, G, I.'
  },
  {
    question: 'Find the next letter: Z, Y, X, W, ?',
    options: ['U', 'V', 'T', 'S'],
    answer: 'V',
    explanation: 'The letters move backwards by one position. The next letter is V.'
  },
  {
    question: 'Find the next letter: B, D, F, H, ?',
    options: ['I', 'J', 'K', 'L'],
    answer: 'J',
    explanation: 'Each letter skips one letter. The next letter is J.'
  },
  {
    question: 'Find the next letter: A, D, G, J, ?',
    options: ['L', 'M', 'N', 'O'],
    answer: 'M',
    explanation: 'The letters increase by 3 positions: A, D, G, J, M.'
  },
  {
    question: 'Find the next letter: C, F, I, L, ?',
    options: ['M', 'N', 'O', 'P'],
    answer: 'O',
    explanation: 'Each letter increases by 3 positions. The next letter after L is O.'
  },
  {
    question: 'Find the next letter: A, Z, B, Y, C, X, ?',
    options: ['D', 'W', 'E', 'V'],
    answer: 'D',
    explanation: 'The alternating patterns are A, B, C, D and Z, Y, X.'
  },
  {
    question: 'Find the next letter: M, N, O, P, ?',
    options: ['Q', 'R', 'S', 'T'],
    answer: 'Q',
    explanation: 'The letters follow alphabetical order. The next letter after P is Q.'
  },
  {
    question: 'Find the next letter: Z, X, V, T, ?',
    options: ['S', 'R', 'Q', 'P'],
    answer: 'R',
    explanation: 'Each letter moves backwards by 2 positions: Z, X, V, T, R.'
  },
  {
    question: 'Find the next letter: B, E, I, N, ?',
    options: ['S', 'T', 'U', 'V'],
    answer: 'T',
    explanation: 'The position differences are +3, +4, +5. The next difference is +6. N (14) + 6 = T (20).'
  }
]

export const codingDecodingQuestions = [
  {
    question: 'If CAT is coded as DBU, how is DOG coded?',
    options: ['EPH', 'FPH', 'EOG', 'DPH'],
    answer: 'EPH',
    explanation: 'Each letter moves forward by one position: D → E, O → P, G → H.'
  },
  {
    question: 'If BAT is coded as CBU, how is PEN coded?',
    options: ['QFO', 'RFO', 'QEN', 'PFO'],
    answer: 'QFO',
    explanation: 'Each letter moves forward by one position: P → Q, E → F, N → O.'
  },
  {
    question: 'If APPLE is coded as ELPPA, how is MANGO coded?',
    options: ['OGNAM', 'MOGNA', 'ONMAG', 'AGNOM'],
    answer: 'OGNAM',
    explanation: 'The word is written in reverse order. MANGO becomes OGNAM.'
  },
  {
    question: 'If A = 1, B = 2, C = 3, what is the value of BAD?',
    options: ['6', '7', '8', '9'],
    answer: '7',
    explanation: 'B = 2, A = 1, D = 4. Total = 2 + 1 + 4 = 7.'
  },
  {
    question: 'If each letter is moved forward by 2 positions, how is SUN coded?',
    options: ['UWP', 'TVP', 'UVO', 'SWP'],
    answer: 'UWP',
    explanation: 'S → U, U → W, N → P. Therefore, SUN becomes UWP.'
  },
  {
    question: 'If BOOK is coded as CPPL, how is TREE coded?',
    options: ['USFF', 'UQFF', 'USFE', 'VSFF'],
    answer: 'USFF',
    explanation: 'Each letter moves forward by one position: T → U, R → S, E → F, E → F.'
  },
  {
    question: 'If Z = 1, Y = 2, X = 3, what is the code for CAT?',
    options: ['24-26-7', '3-1-20', '24-1-7', '23-26-8'],
    answer: '24-26-7',
    explanation: 'Using reverse alphabet positions: C = 24, A = 26, T = 7.'
  },
  {
    question: 'If FISH is coded as GJTI, how is BIRD coded?',
    options: ['CJSE', 'CJRF', 'DKSE', 'BJSE'],
    answer: 'CJSE',
    explanation: 'Each letter moves forward by one position: B → C, I → J, R → S, D → E.'
  },
  {
    question: 'If TABLE is coded as UBCMF, how is CHAIR coded?',
    options: ['DIBJS', 'DIBIR', 'EIBJS', 'DHBJS'],
    answer: 'DIBJS',
    explanation: 'Each letter moves forward by one position: C → D, H → I, A → B, I → J, R → S.'
  },
  {
    question: 'If RAM is coded as 18-1-13, how is PEN coded?',
    options: ['16-5-14', '15-5-14', '16-4-13', '17-5-15'],
    answer: '16-5-14',
    explanation: 'Use alphabetical positions: P = 16, E = 5, N = 14.'
  }
]

export const bloodRelationsQuestions = [
  {
    question: 'A is the father of B. B is the sister of C. How is A related to C?',
    options: ['Uncle', 'Father', 'Brother', 'Grandfather'],
    answer: 'Father',
    explanation: 'A is the father of B, and B and C are siblings. Therefore, A is also the father of C.'
  },
  {
    question: 'P is the mother of Q. Q is the brother of R. How is P related to R?',
    options: ['Aunt', 'Sister', 'Mother', 'Grandmother'],
    answer: 'Mother',
    explanation: 'Q and R are siblings. Since P is Q’s mother, P is also R’s mother.'
  },
  {
    question: 'A is the brother of B. B is the mother of C. How is A related to C?',
    options: ['Father', 'Uncle', 'Brother', 'Grandfather'],
    answer: 'Uncle',
    explanation: 'A is the brother of C’s mother. Therefore, A is C’s uncle.'
  },
  {
    question: 'X is the son of Y. Y is the daughter of Z. How is Z related to X?',
    options: ['Father', 'Grandparent', 'Brother', 'Uncle'],
    answer: 'Grandparent',
    explanation: 'Y is the child of Z, and X is Y’s son. Therefore, Z is X’s grandparent.'
  },
  {
    question: 'M is the sister of N. N is the father of O. How is M related to O?',
    options: ['Mother', 'Aunt', 'Sister', 'Grandmother'],
    answer: 'Aunt',
    explanation: 'M is the sister of O’s father. Therefore, M is O’s aunt.'
  },
  {
    question: 'A is the wife of B. C is the son of A and B. How is B related to C?',
    options: ['Uncle', 'Brother', 'Father', 'Grandfather'],
    answer: 'Father',
    explanation: 'B is the husband of A, and C is their son. Therefore, B is C’s father.'
  },
  {
    question: 'R is the daughter of S. T is the brother of S. How is T related to R?',
    options: ['Father', 'Uncle', 'Brother', 'Grandfather'],
    answer: 'Uncle',
    explanation: 'T is the brother of R’s parent. Therefore, T is R’s uncle.'
  },
  {
    question: 'A is the mother of B. B is the father of C. How is A related to C?',
    options: ['Aunt', 'Mother', 'Grandmother', 'Sister'],
    answer: 'Grandmother',
    explanation: 'A is the mother of C’s father. Therefore, A is C’s grandmother.'
  },
  {
    question: 'K is the brother of L. L is the daughter of M. How is K related to M?',
    options: ['Son', 'Father', 'Uncle', 'Grandfather'],
    answer: 'Son',
    explanation: 'K and L are siblings. Since L is M’s daughter, K is also M’s son.'
  },
  {
    question: 'P is the father of Q. Q is the mother of R. How is P related to R?',
    options: ['Uncle', 'Father', 'Grandfather', 'Brother'],
    answer: 'Grandfather',
    explanation: 'P is the father of R’s mother. Therefore, P is R’s grandfather.'
  }
]

export const directionSenseQuestions = [
  {
    question: 'A person walks 5 km north and then 3 km south. How far is the person from the starting point?',
    options: ['2 km north', '2 km south', '8 km north', '3 km north'],
    answer: '2 km north',
    explanation: 'The person walks 5 km north and 3 km south. Net distance = 5 - 3 = 2 km north.'
  },
  {
    question: 'Ravi walks 4 km east and then 3 km north. In which direction is he from the starting point?',
    options: ['South-East', 'North-East', 'North-West', 'South-West'],
    answer: 'North-East',
    explanation: 'East and north together indicate the North-East direction.'
  },
  {
    question: 'A person is facing north. He turns right. Which direction is he facing now?',
    options: ['West', 'South', 'East', 'North'],
    answer: 'East',
    explanation: 'When facing north, turning right means facing east.'
  },
  {
    question: 'A person is facing east. He turns left. Which direction is he facing?',
    options: ['South', 'North', 'West', 'East'],
    answer: 'North',
    explanation: 'When facing east, turning left means facing north.'
  },
  {
    question: 'Meena walks 6 km south and then 6 km north. Where is she now?',
    options: ['6 km south', '6 km north', 'Starting point', '12 km south'],
    answer: 'Starting point',
    explanation: 'Equal distances in opposite directions cancel each other.'
  },
  {
    question: 'A person faces west and turns right. Which direction is he facing?',
    options: ['North', 'South', 'East', 'West'],
    answer: 'North',
    explanation: 'When facing west, turning right means facing north.'
  },
  {
    question: 'A man walks 5 km east and then 5 km north. What is the shortest distance from the starting point?',
    options: ['5 km', '10 km', 'Approximately 7.07 km', '15 km'],
    answer: 'Approximately 7.07 km',
    explanation: 'Using Pythagoras theorem: distance = √(5² + 5²) = √50 ≈ 7.07 km.'
  },
  {
    question: 'A person is facing south. He turns left. Which direction is he facing?',
    options: ['East', 'West', 'North', 'South'],
    answer: 'East',
    explanation: 'When facing south, turning left means facing east.'
  },
  {
    question: 'Arun walks 3 km north, turns right and walks 4 km. In which direction is he from the starting point?',
    options: ['North-East', 'North-West', 'South-East', 'South-West'],
    answer: 'North-East',
    explanation: 'He moves 3 km north and 4 km east, so he is in the North-East direction.'
  },
  {
    question: 'A person walks 8 km west and then 6 km east. How far is the person from the starting point?',
    options: ['2 km east', '2 km west', '14 km west', '6 km east'],
    answer: '2 km west',
    explanation: 'Net distance = 8 - 6 = 2 km west.'
  }
]
export const seatingArrangementQuestions = [
  {
    question: 'Five people A, B, C, D and E sit in a row. A sits at the left end. Who sits at the left end?',
    options: ['A', 'B', 'C', 'D'],
    answer: 'A',
    explanation: 'The question directly states that A sits at the left end.'
  },
  {
    question: 'A, B and C sit in a row. B sits between A and C. Who is in the middle?',
    options: ['A', 'B', 'C', 'Cannot be determined'],
    answer: 'B',
    explanation: 'B is explicitly stated to sit between A and C.'
  },
  {
    question: 'P, Q and R sit in a row. P sits to the left of Q, and Q sits to the left of R. Who sits at the right end?',
    options: ['P', 'Q', 'R', 'Cannot be determined'],
    answer: 'R',
    explanation: 'The order is P, Q, R from left to right.'
  },
  {
    question: 'Four people sit in a row. Ravi sits second from the left. What is his position from the right?',
    options: ['First', 'Second', 'Third', 'Fourth'],
    answer: 'Third',
    explanation: 'In a row of four, the second position from the left is third from the right.'
  },
  {
    question: 'Six people sit in a row. How many people are sitting between the first and fourth positions?',
    options: ['1', '2', '3', '4'],
    answer: '2',
    explanation: 'The second and third positions lie between the first and fourth positions.'
  },
  {
    question: 'A, B, C and D sit in a row. A sits immediately left of B. C sits immediately right of B. What is the order of these three people?',
    options: ['A-B-C', 'B-A-C', 'C-B-A', 'A-C-B'],
    answer: 'A-B-C',
    explanation: 'A is immediately left of B, and C is immediately right of B.'
  },
  {
    question: 'Five people sit in a row. If M is at the centre, what is M’s position from the left?',
    options: ['First', 'Second', 'Third', 'Fourth'],
    answer: 'Third',
    explanation: 'The middle position in a row of five is the third position.'
  },
  {
    question: 'Seven people sit in a row. What is the middle position?',
    options: ['Second', 'Third', 'Fourth', 'Fifth'],
    answer: 'Fourth',
    explanation: 'The middle position is (7 + 1) / 2 = 4.'
  },
  {
    question: 'A person is facing north. Another person sits immediately to their right. In which direction is the second person?',
    options: ['North', 'South', 'East', 'West'],
    answer: 'East',
    explanation: 'When a person faces north, their right side is east.'
  },
  {
    question: 'Eight people sit in a row. What is the position of the person sitting third from the right, counted from the left?',
    options: ['Fourth', 'Fifth', 'Sixth', 'Seventh'],
    answer: 'Sixth',
    explanation: 'Position from left = 8 - 3 + 1 = 6.'
  }
]
export const rankingOrderQuestions = [
  {
    question: 'Ravi is 5th from the top in a class of 30 students. What is his position from the bottom?',
    options: ['24th', '25th', '26th', '20th'],
    answer: '26th',
    explanation: 'Position from bottom = Total students - Position from top + 1 = 30 - 5 + 1 = 26.'
  },
  {
    question: 'A student is 8th from the left and 12th from the right in a row. How many students are there?',
    options: ['18', '19', '20', '21'],
    answer: '19',
    explanation: 'Total = 8 + 12 - 1 = 19.'
  },
  {
    question: 'In a class of 40 students, Priya is 15th from the top. What is her rank from the bottom?',
    options: ['24th', '25th', '26th', '27th'],
    answer: '26th',
    explanation: 'Rank from bottom = 40 - 15 + 1 = 26.'
  },
  {
    question: 'Arun is 7th from the left in a row of 20 people. What is his position from the right?',
    options: ['12th', '13th', '14th', '15th'],
    answer: '14th',
    explanation: 'Position from right = 20 - 7 + 1 = 14.'
  },
  {
    question: 'Meena is 10th from the top and 21st from the bottom. How many students are there?',
    options: ['29', '30', '31', '32'],
    answer: '30',
    explanation: 'Total students = 10 + 21 - 1 = 30.'
  },
  {
    question: 'Five people are standing in a line. Kumar is exactly in the middle. What is his position from the left?',
    options: ['1st', '2nd', '3rd', '4th'],
    answer: '3rd',
    explanation: 'The middle position in a row of five is the third position.'
  },
  {
    question: 'A is taller than B. B is taller than C. Who is the shortest?',
    options: ['A', 'B', 'C', 'Cannot be determined'],
    answer: 'C',
    explanation: 'The height order is A > B > C, so C is the shortest.'
  },
  {
    question: 'In a race, Ravi finishes before Kumar but after Arun. Who finishes first among the three?',
    options: ['Ravi', 'Kumar', 'Arun', 'Cannot be determined'],
    answer: 'Arun',
    explanation: 'The order is Arun, Ravi, Kumar.'
  },
  {
    question: 'There are 25 students in a row. A student is 9th from the right. What is the position from the left?',
    options: ['15th', '16th', '17th', '18th'],
    answer: '17th',
    explanation: 'Position from left = 25 - 9 + 1 = 17.'
  },
  {
    question: 'In a class, Rani ranks 12th from the top and 18th from the bottom. How many students are there?',
    options: ['28', '29', '30', '31'],
    answer: '29',
    explanation: 'Total students = 12 + 18 - 1 = 29.'
  }
]
export const analogyQuestions = [
  {
    question: 'Bird : Fly :: Fish : ?',
    options: ['Run', 'Swim', 'Walk', 'Jump'],
    answer: 'Swim',
    explanation: 'A bird flies, and a fish swims.'
  },
  {
    question: 'Doctor : Hospital :: Teacher : ?',
    options: ['Court', 'School', 'Bank', 'Market'],
    answer: 'School',
    explanation: 'A doctor works in a hospital, and a teacher works in a school.'
  },
  {
    question: 'Pen : Write :: Knife : ?',
    options: ['Cut', 'Draw', 'Read', 'Paint'],
    answer: 'Cut',
    explanation: 'A pen is used to write, and a knife is used to cut.'
  },
  {
    question: 'Day : Night :: Hot : ?',
    options: ['Warm', 'Cold', 'Summer', 'Light'],
    answer: 'Cold',
    explanation: 'Day and night are opposites, just as hot and cold are opposites.'
  },
  {
    question: 'Puppy : Dog :: Kitten : ?',
    options: ['Cow', 'Cat', 'Goat', 'Horse'],
    answer: 'Cat',
    explanation: 'A puppy is a young dog, and a kitten is a young cat.'
  },
  {
    question: 'India : Rupee :: USA : ?',
    options: ['Euro', 'Dollar', 'Pound', 'Yen'],
    answer: 'Dollar',
    explanation: 'The rupee is the currency of India, and the dollar is the currency of the USA.'
  },
  {
    question: '2 : 4 :: 5 : ?',
    options: ['10', '15', '20', '25'],
    answer: '10',
    explanation: 'The second number is twice the first number.'
  },
  {
    question: 'ABC : DEF :: GHI : ?',
    options: ['JKL', 'MNO', 'XYZ', 'EFG'],
    answer: 'JKL',
    explanation: 'Each letter moves forward by three positions.'
  },
  {
    question: 'Eye : See :: Ear : ?',
    options: ['Speak', 'Hear', 'Touch', 'Smell'],
    answer: 'Hear',
    explanation: 'Eyes are used for seeing, and ears are used for hearing.'
  },
  {
    question: 'Author : Book :: Painter : ?',
    options: ['Song', 'Painting', 'Building', 'Machine'],
    answer: 'Painting',
    explanation: 'An author creates a book, and a painter creates a painting.'
  }
]
export const classificationQuestions = [
  {
    question: 'Find the odd one out: Apple, Mango, Banana, Carrot.',
    options: ['Apple', 'Mango', 'Banana', 'Carrot'],
    answer: 'Carrot',
    explanation: 'Carrot is a vegetable, while the others are fruits.'
  },
  {
    question: 'Find the odd one out: Dog, Cat, Cow, Lion.',
    options: ['Dog', 'Cat', 'Cow', 'Lion'],
    answer: 'Lion',
    explanation: 'Lion is a wild animal, while the others are commonly domesticated animals.'
  },
  {
    question: 'Find the odd one out: 2, 4, 6, 9.',
    options: ['2', '4', '6', '9'],
    answer: '9',
    explanation: '2, 4 and 6 are even numbers, while 9 is odd.'
  },
  {
    question: 'Find the odd one out: January, March, May, Monday.',
    options: ['January', 'March', 'May', 'Monday'],
    answer: 'Monday',
    explanation: 'Monday is a day of the week, while the others are months.'
  },
  {
    question: 'Find the odd one out: Square, Rectangle, Triangle, Circle.',
    options: ['Square', 'Rectangle', 'Triangle', 'Circle'],
    answer: 'Circle',
    explanation: 'A circle has no straight sides, while the others are polygons.'
  },
  {
    question: 'Find the odd one out: Rose, Lotus, Jasmine, Potato.',
    options: ['Rose', 'Lotus', 'Jasmine', 'Potato'],
    answer: 'Potato',
    explanation: 'Potato is a vegetable, while the others are flowers.'
  },
  {
    question: 'Find the odd one out: 3, 5, 7, 10.',
    options: ['3', '5', '7', '10'],
    answer: '10',
    explanation: '3, 5 and 7 are prime numbers, while 10 is not prime.'
  },
  {
    question: 'Find the odd one out: Mercury, Venus, Earth, Moon.',
    options: ['Mercury', 'Venus', 'Earth', 'Moon'],
    answer: 'Moon',
    explanation: 'The Moon is a natural satellite, while the others are planets.'
  },
  {
    question: 'Find the odd one out: Keyboard, Mouse, Monitor, Chair.',
    options: ['Keyboard', 'Mouse', 'Monitor', 'Chair'],
    answer: 'Chair',
    explanation: 'Chair is furniture, while the others are computer-related devices.'
  },
  {
    question: 'Find the odd one out: 16, 25, 36, 48.',
    options: ['16', '25', '36', '48'],
    answer: '48',
    explanation: '16, 25 and 36 are perfect squares, while 48 is not.'
  }
]
export const syllogismQuestions = [
  {
    question: 'Statements: All cats are animals. All animals are living beings. Conclusion: All cats are living beings.',
    options: ['True', 'False', 'Cannot be determined', 'None of these'],
    answer: 'True',
    explanation: 'Cats are animals, and all animals are living beings. Therefore, all cats are living beings.'
  },
  {
    question: 'Statements: All roses are flowers. Some flowers are red. Conclusion: All roses are red.',
    options: ['True', 'False', 'Cannot be determined', 'None of these'],
    answer: 'Cannot be determined',
    explanation: 'We know some flowers are red, but we cannot confirm that all roses are red.'
  },
  {
    question: 'Statements: All dogs are mammals. All mammals are animals. Conclusion: All dogs are animals.',
    options: ['True', 'False', 'Cannot be determined', 'None of these'],
    answer: 'True',
    explanation: 'Dogs belong to mammals, and mammals belong to animals.'
  },
  {
    question: 'Statements: Some students are athletes. All athletes are healthy. Conclusion: Some students are healthy.',
    options: ['True', 'False', 'Cannot be determined', 'None of these'],
    answer: 'True',
    explanation: 'The students who are athletes are healthy.'
  },
  {
    question: 'Statements: No birds are mammals. All sparrows are birds. Conclusion: No sparrows are mammals.',
    options: ['True', 'False', 'Cannot be determined', 'None of these'],
    answer: 'True',
    explanation: 'Sparrows are birds, and no birds are mammals.'
  },
  {
    question: 'Statements: All pens are stationery items. Some stationery items are expensive. Conclusion: All pens are expensive.',
    options: ['True', 'False', 'Cannot be determined', 'None of these'],
    answer: 'Cannot be determined',
    explanation: 'Only some stationery items are expensive. Nothing confirms that all pens are expensive.'
  },
  {
    question: 'Statements: Some fruits are sweet. All sweet things are tasty. Conclusion: Some fruits are tasty.',
    options: ['True', 'False', 'Cannot be determined', 'None of these'],
    answer: 'True',
    explanation: 'The fruits that are sweet are also tasty.'
  },
  {
    question: 'Statements: All cars are vehicles. No vehicles are trees. Conclusion: No cars are trees.',
    options: ['True', 'False', 'Cannot be determined', 'None of these'],
    answer: 'True',
    explanation: 'Cars are vehicles, and vehicles are not trees.'
  },
  {
    question: 'Statements: Some teachers are writers. Some writers are singers. Conclusion: Some teachers are singers.',
    options: ['True', 'False', 'Cannot be determined', 'None of these'],
    answer: 'Cannot be determined',
    explanation: 'The two groups of writers may be different. There is no definite connection between teachers and singers.'
  },
  {
    question: 'Statements: All laptops are computers. Some computers are expensive. Conclusion: Some laptops are expensive.',
    options: ['True', 'False', 'Cannot be determined', 'None of these'],
    answer: 'Cannot be determined',
    explanation: 'The expensive computers may or may not be laptops.'
  }
]
export const statementConclusionQuestions = [
  {
    question: 'Statement: The government has announced free education for all children up to 14 years. Conclusion: All children up to 14 years can receive free education.',
    options: ['Conclusion follows', 'Conclusion does not follow', 'Cannot be determined', 'None of these'],
    answer: 'Conclusion follows',
    explanation: 'The statement clearly announces free education for children up to 14 years.'
  },
  {
    question: 'Statement: Regular exercise improves physical fitness. Conclusion: People who exercise regularly may improve their fitness.',
    options: ['Conclusion follows', 'Conclusion does not follow', 'Cannot be determined', 'None of these'],
    answer: 'Conclusion follows',
    explanation: 'The conclusion directly agrees with the information in the statement.'
  },
  {
    question: 'Statement: The library will remain closed on Sunday. Conclusion: People cannot borrow books from the library on Sunday.',
    options: ['Conclusion follows', 'Conclusion does not follow', 'Cannot be determined', 'None of these'],
    answer: 'Conclusion follows',
    explanation: 'Since the library is closed, normal borrowing services will not be available.'
  },
  {
    question: 'Statement: Some students participated in the science exhibition. Conclusion: All students participated in the science exhibition.',
    options: ['Conclusion follows', 'Conclusion does not follow', 'Cannot be determined', 'None of these'],
    answer: 'Conclusion does not follow',
    explanation: 'The statement says only some students participated, not all students.'
  },
  {
    question: 'Statement: The company provides training to newly recruited employees. Conclusion: Newly recruited employees receive training from the company.',
    options: ['Conclusion follows', 'Conclusion does not follow', 'Cannot be determined', 'None of these'],
    answer: 'Conclusion follows',
    explanation: 'The conclusion directly restates the information in the statement.'
  },
  {
    question: 'Statement: Heavy rainfall is expected in the city tomorrow. Conclusion: People should carry umbrellas if they go outside tomorrow.',
    options: ['Conclusion follows', 'Conclusion does not follow', 'Cannot be determined', 'None of these'],
    answer: 'Conclusion follows',
    explanation: 'Carrying an umbrella is a reasonable precaution based on the rainfall forecast.'
  },
  {
    question: 'Statement: The school has introduced a new computer laboratory. Conclusion: Every student in the school owns a computer.',
    options: ['Conclusion follows', 'Conclusion does not follow', 'Cannot be determined', 'None of these'],
    answer: 'Conclusion does not follow',
    explanation: 'A new laboratory does not mean every student owns a computer.'
  },
  {
    question: 'Statement: Candidates must bring their hall tickets to the examination. Conclusion: Candidates without hall tickets may not be allowed to take the examination.',
    options: ['Conclusion follows', 'Conclusion does not follow', 'Cannot be determined', 'None of these'],
    answer: 'Conclusion follows',
    explanation: 'The instruction makes the hall ticket a required document for the examination.'
  },
  {
    question: 'Statement: The price of petrol has increased this month. Conclusion: The price of diesel has also increased this month.',
    options: ['Conclusion follows', 'Conclusion does not follow', 'Cannot be determined', 'None of these'],
    answer: 'Cannot be determined',
    explanation: 'The statement provides information only about petrol, not diesel.'
  },
  {
    question: 'Statement: All employees must attend the safety training session. Conclusion: Employees are required to attend the safety training session.',
    options: ['Conclusion follows', 'Conclusion does not follow', 'Cannot be determined', 'None of these'],
    answer: 'Conclusion follows',
    explanation: 'The conclusion directly follows from the compulsory attendance instruction.'
  }
]
export const puzzleQuestions = [
  {
    question: 'Five people A, B, C, D and E stand in a line. A is before B. B is before C. Who is definitely after A?',
    options: ['B', 'C', 'Both B and C', 'Cannot be determined'],
    answer: 'Both B and C',
    explanation: 'Since A is before B and B is before C, both B and C are after A.'
  },
  {
    question: 'Ravi is taller than Kumar. Kumar is taller than Mani. Who is the shortest?',
    options: ['Ravi', 'Kumar', 'Mani', 'Cannot be determined'],
    answer: 'Mani',
    explanation: 'The order is Ravi > Kumar > Mani. Therefore, Mani is the shortest.'
  },
  {
    question: 'Four friends P, Q, R and S sit in a row. P is to the left of Q. R is to the right of Q. Who is between P and R?',
    options: ['P', 'Q', 'R', 'S'],
    answer: 'Q',
    explanation: 'The given order is P - Q - R. Therefore, Q is between P and R.'
  },
  {
    question: 'Anu is older than Banu. Banu is older than Chitra. Who is the youngest?',
    options: ['Anu', 'Banu', 'Chitra', 'Cannot be determined'],
    answer: 'Chitra',
    explanation: 'The age order is Anu > Banu > Chitra. Chitra is the youngest.'
  },
  {
    question: 'Three boxes are red, blue and green. The red box is heavier than the blue box. The green box is heavier than the red box. Which box is the heaviest?',
    options: ['Red', 'Blue', 'Green', 'Cannot be determined'],
    answer: 'Green',
    explanation: 'Green is heavier than red, and red is heavier than blue.'
  },
  {
    question: 'Five students have different ranks. Arun ranks above Bala. Bala ranks above Charan. Who ranks lowest among these three?',
    options: ['Arun', 'Bala', 'Charan', 'Cannot be determined'],
    answer: 'Charan',
    explanation: 'The order is Arun, Bala, Charan from highest to lowest.'
  },
  {
    question: 'A is the brother of B. B is the sister of C. How is A related to C?',
    options: ['Brother', 'Sister', 'Father', 'Cannot be determined'],
    answer: 'Brother',
    explanation: 'A is male and shares the sibling relationship with C through B. Therefore, A is C’s brother.'
  },
  {
    question: 'Four books W, X, Y and Z are arranged in order. W comes before X. X comes before Y. Y comes before Z. Which book comes last?',
    options: ['W', 'X', 'Y', 'Z'],
    answer: 'Z',
    explanation: 'The order is W - X - Y - Z. Therefore, Z comes last.'
  },
  {
    question: 'Mohan walks 5 metres north and then 5 metres east. In which direction is he from his starting point?',
    options: ['North', 'East', 'North-East', 'South-East'],
    answer: 'North-East',
    explanation: 'Moving north and then east places Mohan in the north-east direction.'
  },
  {
    question: 'In a group of six people, every person shakes hands with every other person exactly once. How many handshakes take place?',
    options: ['10', '12', '15', '18'],
    answer: '15',
    explanation: 'Number of handshakes = n(n - 1) / 2 = 6 × 5 / 2 = 15.'
  }
]