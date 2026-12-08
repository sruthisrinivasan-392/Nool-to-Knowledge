
export const numberSystemQuestions = [
  {
    question: 'Which of the following is a prime number?',
    options: ['9', '15', '17', '21'],
    answer: '17',
    explanation: '17 has exactly two factors: 1 and 17.'
  },
  {
    question: 'Which is the smallest natural number?',
    options: ['0', '1', '2', '10'],
    answer: '1',
    explanation: 'Natural numbers start from 1.'
  },
  {
    question: 'Which of the following is a whole number?',
    options: ['-5', '0', '1/2', '-2'],
    answer: '0',
    explanation: 'Whole numbers include 0 and all positive natural numbers.'
  },
  {
    question: 'What is the smallest prime number?',
    options: ['0', '1', '2', '3'],
    answer: '2',
    explanation: '2 is the smallest prime number and the only even prime number.'
  },
  {
    question: 'Which of these is an even number?',
    options: ['13', '17', '21', '24'],
    answer: '24',
    explanation: '24 is divisible by 2 without a remainder.'
  },
  {
    question: 'Which of these is an irrational number?',
    options: ['1/2', '4', '√2', '0.5'],
    answer: '√2',
    explanation: '√2 cannot be expressed as a fraction of two integers.'
  },
  {
    question: 'How many factors does the number 12 have?',
    options: ['4', '5', '6', '7'],
    answer: '6',
    explanation: 'The factors are 1, 2, 3, 4, 6 and 12.'
  },
  {
    question: 'Which number is neither prime nor composite?',
    options: ['1', '2', '3', '5'],
    answer: '1',
    explanation: 'The number 1 has only one positive factor.'
  },
  {
    question: 'Which of these is an integer?',
    options: ['2.5', '3/4', '-7', '√3'],
    answer: '-7',
    explanation: 'Integers include negative whole numbers, zero and positive whole numbers.'
  },
  {
    question: 'What is the sum of the first five natural numbers?',
    options: ['10', '15', '20', '25'],
    answer: '15',
    explanation: '1 + 2 + 3 + 4 + 5 = 15.'
  }
]

export const simplificationQuestions = [
  {
    question: 'Solve: 15 + 5 × 3 - 4',
    options: ['56', '26', '30', '20'],
    answer: '26',
    explanation: 'First multiply 5 × 3 = 15. Then 15 + 15 - 4 = 26.'
  },
  {
    question: 'Solve: 20 + 10 ÷ 2',
    options: ['15', '25', '30', '35'],
    answer: '25',
    explanation: 'Division first: 10 ÷ 2 = 5. Then 20 + 5 = 25.'
  },
  {
    question: 'Solve: (12 + 8) × 2',
    options: ['20', '30', '40', '50'],
    answer: '40',
    explanation: 'First solve brackets: 12 + 8 = 20. Then 20 × 2 = 40.'
  },
  {
    question: 'Solve: 36 ÷ 6 × 3',
    options: ['2', '6', '18', '24'],
    answer: '18',
    explanation: 'Division and multiplication have equal priority. Solve left to right: 36 ÷ 6 = 6, then 6 × 3 = 18.'
  },
  {
    question: 'Solve: 50 - 20 ÷ 4',
    options: ['45', '40', '30', '10'],
    answer: '45',
    explanation: 'First divide 20 ÷ 4 = 5. Then 50 - 5 = 45.'
  },
  {
    question: 'Solve: 5² + 10',
    options: ['20', '25', '35', '40'],
    answer: '35',
    explanation: 'First calculate 5² = 25. Then 25 + 10 = 35.'
  },
  {
    question: 'Solve: 100 ÷ (5 × 4)',
    options: ['2', '5', '10', '20'],
    answer: '5',
    explanation: 'First solve brackets: 5 × 4 = 20. Then 100 ÷ 20 = 5.'
  },
  {
    question: 'Solve: 18 + 12 ÷ 3 × 2',
    options: ['20', '24', '26', '30'],
    answer: '26',
    explanation: 'Division and multiplication from left to right: 12 ÷ 3 = 4, 4 × 2 = 8. Then 18 + 8 = 26.'
  },
  {
    question: 'Solve: 40 - 5 × 6 + 10',
    options: ['15', '20', '25', '30'],
    answer: '20',
    explanation: 'First multiply 5 × 6 = 30. Then 40 - 30 + 10 = 20.'
  },
  {
    question: 'Solve: (30 - 10) ÷ 5 + 6',
    options: ['8', '10', '12', '14'],
    answer: '10',
    explanation: 'First brackets: 30 - 10 = 20. Then 20 ÷ 5 = 4. Finally 4 + 6 = 10.'
  }
]

export const percentageQuestions = [
  {
    question: 'Find 25% of 400.',
    options: ['50', '75', '100', '125'],
    answer: '100',
    explanation: '25% of 400 = (25 / 100) × 400 = 100.'
  },
  {
    question: 'What is 10% of 750?',
    options: ['50', '65', '75', '85'],
    answer: '75',
    explanation: '10% of 750 = (10 / 100) × 750 = 75.'
  },
  {
    question: 'A student scores 90 marks out of 120. Find the percentage.',
    options: ['65%', '70%', '75%', '80%'],
    answer: '75%',
    explanation: '(90 / 120) × 100 = 75%.'
  },
  {
    question: 'Convert 50% into a fraction.',
    options: ['1/4', '1/2', '3/4', '1/5'],
    answer: '1/2',
    explanation: '50/100 = 1/2.'
  },
  {
    question: 'Find 20% of 250.',
    options: ['25', '40', '50', '60'],
    answer: '50',
    explanation: '(20 / 100) × 250 = 50.'
  },
  {
    question: 'A price increases from ₹200 to ₹250. Find the percentage increase.',
    options: ['20%', '25%', '30%', '50%'],
    answer: '25%',
    explanation: 'Increase = 250 - 200 = 50. Percentage increase = (50 / 200) × 100 = 25%.'
  },
  {
    question: 'Convert 75% into a fraction.',
    options: ['1/2', '1/4', '3/4', '2/5'],
    answer: '3/4',
    explanation: '75/100 = 3/4 after simplification.'
  },
  {
    question: 'What is 40% of 600?',
    options: ['200', '220', '240', '260'],
    answer: '240',
    explanation: '(40 / 100) × 600 = 240.'
  },
  {
    question: 'A number is increased by 10% from 500. What is the new number?',
    options: ['510', '525', '550', '600'],
    answer: '550',
    explanation: '10% of 500 = 50. New number = 500 + 50 = 550.'
  },
  {
    question: 'A value decreases from 800 to 600. Find the percentage decrease.',
    options: ['20%', '25%', '30%', '40%'],
    answer: '25%',
    explanation: 'Decrease = 800 - 600 = 200. Percentage decrease = (200 / 800) × 100 = 25%.'
  }
]

export const profitLossQuestions = [
  {
    question: 'An item is purchased for ₹400 and sold for ₹500. Find the profit.',
    options: ['₹50', '₹100', '₹150', '₹200'],
    answer: '₹100',
    explanation: 'Profit = SP - CP = 500 - 400 = ₹100.'
  },
  {
    question: 'An item costs ₹800 and is sold for ₹600. Find the loss.',
    options: ['₹100', '₹150', '₹200', '₹250'],
    answer: '₹200',
    explanation: 'Loss = CP - SP = 800 - 600 = ₹200.'
  },
  {
    question: 'A product is purchased for ₹500 and sold for ₹600. Find the profit percentage.',
    options: ['10%', '15%', '20%', '25%'],
    answer: '20%',
    explanation: 'Profit = 600 - 500 = ₹100. Profit percentage = (100 / 500) × 100 = 20%.'
  },
  {
    question: 'A product is purchased for ₹1,000 and sold for ₹800. Find the loss percentage.',
    options: ['10%', '15%', '20%', '25%'],
    answer: '20%',
    explanation: 'Loss = 1,000 - 800 = ₹200. Loss percentage = (200 / 1,000) × 100 = 20%.'
  },
  {
    question: 'An item costs ₹750. It is sold at a profit of ₹150. Find the selling price.',
    options: ['₹800', '₹850', '₹900', '₹950'],
    answer: '₹900',
    explanation: 'SP = CP + Profit = 750 + 150 = ₹900.'
  },
  {
    question: 'An item is sold for ₹720 at a loss of ₹80. Find its cost price.',
    options: ['₹640', '₹720', '₹800', '₹850'],
    answer: '₹800',
    explanation: 'CP = SP + Loss = 720 + 80 = ₹800.'
  },
  {
    question: 'A shopkeeper buys a product for ₹2,000 and sells it at a profit of 10%. Find the selling price.',
    options: ['₹2,100', '₹2,200', '₹2,300', '₹2,400'],
    answer: '₹2,200',
    explanation: 'Profit = 10% of 2,000 = ₹200. SP = 2,000 + 200 = ₹2,200.'
  },
  {
    question: 'A product costing ₹600 is sold at a loss of 15%. Find the selling price.',
    options: ['₹490', '₹500', '₹510', '₹520'],
    answer: '₹510',
    explanation: 'Loss = 15% of 600 = ₹90. SP = 600 - 90 = ₹510.'
  },
  {
    question: 'If the cost price is ₹400 and the profit is 25%, what is the selling price?',
    options: ['₹450', '₹475', '₹500', '₹525'],
    answer: '₹500',
    explanation: 'Profit = 25% of 400 = ₹100. SP = 400 + 100 = ₹500.'
  },
  {
    question: 'A product is sold for ₹900 at a loss of 10%. Find its cost price.',
    options: ['₹950', '₹1,000', '₹1,050', '₹1,100'],
    answer: '₹1,000',
    explanation: 'SP is 90% of CP. CP = (900 × 100) / 90 = ₹1,000.'
  }
]

export const simpleInterestQuestions = [
  {
    question: 'Find the Simple Interest on ₹4,000 at 5% per year for 3 years.',
    options: ['₹400', '₹500', '₹600', '₹700'],
    answer: '₹600',
    explanation: 'SI = (P × R × T) / 100 = (4000 × 5 × 3) / 100 = ₹600.'
  },
  {
    question: 'Find the Simple Interest on ₹2,000 at 10% for 2 years.',
    options: ['₹200', '₹300', '₹400', '₹500'],
    answer: '₹400',
    explanation: 'SI = (2000 × 10 × 2) / 100 = ₹400.'
  },
  {
    question: 'What is the total amount if Principal is ₹5,000 and Simple Interest is ₹1,000?',
    options: ['₹5,000', '₹5,500', '₹6,000', '₹6,500'],
    answer: '₹6,000',
    explanation: 'Amount = Principal + SI = 5000 + 1000 = ₹6,000.'
  },
  {
    question: 'Find the rate if Principal = ₹1,000, SI = ₹200 and Time = 2 years.',
    options: ['5%', '10%', '15%', '20%'],
    answer: '10%',
    explanation: 'R = (SI × 100) / (P × T) = (200 × 100) / (1000 × 2) = 10%.'
  },
  {
    question: 'Find the Simple Interest on ₹3,000 at 8% for 2 years.',
    options: ['₹380', '₹420', '₹480', '₹520'],
    answer: '₹480',
    explanation: 'SI = (3000 × 8 × 2) / 100 = ₹480.'
  },
  {
    question: 'Find the Principal if SI = ₹500, Rate = 10% and Time = 2 years.',
    options: ['₹2,000', '₹2,500', '₹3,000', '₹3,500'],
    answer: '₹2,500',
    explanation: 'P = (SI × 100) / (R × T) = (500 × 100) / (10 × 2) = ₹2,500.'
  },
  {
    question: 'Find the time if Principal = ₹2,000, Rate = 5% and SI = ₹200.',
    options: ['1 year', '2 years', '3 years', '4 years'],
    answer: '2 years',
    explanation: 'T = (SI × 100) / (P × R) = (200 × 100) / (2000 × 5) = 2 years.'
  },
  {
    question: 'Find the Simple Interest on ₹6,000 at 5% for 4 years.',
    options: ['₹800', '₹1,000', '₹1,200', '₹1,400'],
    answer: '₹1,200',
    explanation: 'SI = (6000 × 5 × 4) / 100 = ₹1,200.'
  },
  {
    question: 'At what rate will ₹4,000 earn ₹800 Simple Interest in 4 years?',
    options: ['4%', '5%', '6%', '8%'],
    answer: '5%',
    explanation: 'R = (800 × 100) / (4000 × 4) = 5%.'
  },
  {
    question: 'Find the total amount on ₹3,000 at 10% Simple Interest for 3 years.',
    options: ['₹3,600', '₹3,750', '₹3,900', '₹4,000'],
    answer: '₹3,900',
    explanation: 'SI = (3000 × 10 × 3) / 100 = ₹900. Amount = 3000 + 900 = ₹3,900.'
  }
]

export const compoundInterestQuestions = [
  {
    question: 'Find the Compound Interest on ₹2,000 at 10% per year for 2 years, compounded annually.',
    options: ['₹400', '₹420', '₹440', '₹500'],
    answer: '₹420',
    explanation: 'Amount = 2000 × (1.1)² = ₹2,420. CI = 2,420 - 2,000 = ₹420.'
  },
  {
    question: 'Find the amount on ₹1,000 at 10% per year for 2 years.',
    options: ['₹1,100', '₹1,200', '₹1,210', '₹1,220'],
    answer: '₹1,210',
    explanation: 'Amount = 1000 × (1.1)² = ₹1,210.'
  },
  {
    question: 'Find the Compound Interest on ₹5,000 at 10% per year for 1 year.',
    options: ['₹400', '₹450', '₹500', '₹550'],
    answer: '₹500',
    explanation: 'For one year, CI = (5000 × 10) / 100 = ₹500.'
  },
  {
    question: 'What is the principal if the amount is ₹1,210 after 2 years at 10% compound interest per year?',
    options: ['₹900', '₹1,000', '₹1,100', '₹1,200'],
    answer: '₹1,000',
    explanation: 'Principal = 1210 / (1.1)² = ₹1,000.'
  },
  {
    question: 'Find the Compound Interest on ₹4,000 at 5% per year for 2 years.',
    options: ['₹400', '₹410', '₹420', '₹450'],
    answer: '₹410',
    explanation: 'Amount = 4000 × (1.05)² = ₹4,410. CI = 4,410 - 4,000 = ₹410.'
  },
  {
    question: 'Find the amount on ₹2,000 at 5% per year for 2 years.',
    options: ['₹2,100', '₹2,200', '₹2,205', '₹2,250'],
    answer: '₹2,205',
    explanation: 'Amount = 2000 × (1.05)² = ₹2,205.'
  },
  {
    question: 'What is the difference between Compound Interest and Simple Interest on ₹1,000 at 10% per year for 2 years?',
    options: ['₹5', '₹10', '₹20', '₹100'],
    answer: '₹10',
    explanation: 'CI = ₹210 and SI = ₹200. Difference = ₹10.'
  },
  {
    question: 'Find the Compound Interest on ₹10,000 at 10% per year for 2 years.',
    options: ['₹2,000', '₹2,100', '₹2,200', '₹2,500'],
    answer: '₹2,100',
    explanation: 'Amount = 10000 × (1.1)² = ₹12,100. CI = ₹2,100.'
  },
  {
    question: 'At 10% per year compounded half-yearly, what is the rate for each half-year?',
    options: ['2%', '5%', '10%', '20%'],
    answer: '5%',
    explanation: 'For half-yearly compounding, the annual rate is divided by 2: 10% / 2 = 5%.'
  },
  {
    question: 'At 8% per year compounded quarterly, how many compounding periods are there in 2 years?',
    options: ['4', '6', '8', '10'],
    answer: '8',
    explanation: 'There are 4 quarters in a year. In 2 years, 4 × 2 = 8 periods.'
  }
]

export const ratioProportionQuestions = [
  {
    question: 'Simplify the ratio 24:36.',
    options: ['2:3', '3:4', '4:5', '1:3'],
    answer: '2:3',
    explanation: 'HCF of 24 and 36 is 12. Divide both terms by 12: 24:36 = 2:3.'
  },
  {
    question: 'Divide ₹500 in the ratio 2:3. What is the first share?',
    options: ['₹100', '₹200', '₹300', '₹400'],
    answer: '₹200',
    explanation: 'Total parts = 2 + 3 = 5. First share = 500 × 2/5 = ₹200.'
  },
  {
    question: 'If 2:4 = 3:x, find x.',
    options: ['4', '5', '6', '8'],
    answer: '6',
    explanation: '2/4 = 3/x. Cross multiply: 2x = 12. Therefore, x = 6.'
  },
  {
    question: 'Find the equivalent ratio of 3:5 when the first term is 12.',
    options: ['12:15', '12:18', '12:20', '12:25'],
    answer: '12:20',
    explanation: '3 is multiplied by 4 to get 12. Multiply 5 by 4: 5 × 4 = 20.'
  },
  {
    question: 'The ratio of boys to girls is 3:2. If there are 30 boys, how many girls are there?',
    options: ['10', '15', '20', '25'],
    answer: '20',
    explanation: '3 parts = 30, so 1 part = 10. Girls = 2 × 10 = 20.'
  },
  {
    question: 'Simplify the ratio 45:60.',
    options: ['2:3', '3:4', '4:5', '5:6'],
    answer: '3:4',
    explanation: 'HCF of 45 and 60 is 15. Divide both terms by 15 to get 3:4.'
  },
  {
    question: 'Divide ₹800 in the ratio 3:5. Find the second share.',
    options: ['₹300', '₹400', '₹500', '₹600'],
    answer: '₹500',
    explanation: 'Total parts = 3 + 5 = 8. Second share = 800 × 5/8 = ₹500.'
  },
  {
    question: 'If 5:10 = x:20, find x.',
    options: ['5', '10', '15', '20'],
    answer: '10',
    explanation: '5/10 = x/20. Cross multiply: 10x = 100. Therefore, x = 10.'
  },
  {
    question: 'The ratio of two numbers is 4:7. If their sum is 55, find the smaller number.',
    options: ['15', '20', '25', '35'],
    answer: '20',
    explanation: 'Total parts = 4 + 7 = 11. One part = 55/11 = 5. Smaller number = 4 × 5 = 20.'
  },
  {
    question: 'Which of the following ratios is equivalent to 2:3?',
    options: ['4:5', '6:9', '8:10', '3:5'],
    answer: '6:9',
    explanation: 'Multiply both terms of 2:3 by 3 to get 6:9.'
  }
]

export const averageQuestions = [
  {
    question: 'Find the average of 10, 20, 30 and 40.',
    options: ['20', '25', '30', '35'],
    answer: '25',
    explanation: 'Sum = 10 + 20 + 30 + 40 = 100. Average = 100 / 4 = 25.'
  },
  {
    question: 'The average of 5 numbers is 12. Find their sum.',
    options: ['50', '55', '60', '65'],
    answer: '60',
    explanation: 'Sum = Average × Number of values = 12 × 5 = 60.'
  },
  {
    question: 'Find the average of 8, 12, 16 and 20.',
    options: ['12', '14', '15', '16'],
    answer: '14',
    explanation: 'Sum = 8 + 12 + 16 + 20 = 56. Average = 56 / 4 = 14.'
  },
  {
    question: 'The average of 6 numbers is 15. What is their total?',
    options: ['75', '80', '90', '95'],
    answer: '90',
    explanation: 'Sum = 15 × 6 = 90.'
  },
  {
    question: 'Find the average of the first five natural numbers.',
    options: ['2', '3', '4', '5'],
    answer: '3',
    explanation: 'First five natural numbers are 1, 2, 3, 4, 5. Sum = 15. Average = 15 / 5 = 3.'
  },
  {
    question: 'The average age of 4 students is 20 years. A new student aged 25 joins. Find the new average.',
    options: ['20', '21', '22', '25'],
    answer: '21',
    explanation: 'Original total = 4 × 20 = 80. New total = 80 + 25 = 105. New average = 105 / 5 = 21.'
  },
  {
    question: 'Find the average of 15, 25 and 35.',
    options: ['20', '25', '30', '35'],
    answer: '25',
    explanation: 'Sum = 15 + 25 + 35 = 75. Average = 75 / 3 = 25.'
  },
  {
    question: 'The average of 10 numbers is 8. If each number is increased by 2, what is the new average?',
    options: ['8', '9', '10', '12'],
    answer: '10',
    explanation: 'When every value increases by 2, the average also increases by 2. New average = 8 + 2 = 10.'
  },
  {
    question: 'The average of 3 numbers is 18. Two numbers are 15 and 20. Find the third number.',
    options: ['17', '18', '19', '20'],
    answer: '19',
    explanation: 'Total = 18 × 3 = 54. Third number = 54 - 15 - 20 = 19.'
  },
  {
    question: 'A person travels 60 km in 2 hours and 90 km in 3 hours. Find the average speed for the whole journey.',
    options: ['25 km/hr', '30 km/hr', '35 km/hr', '40 km/hr'],
    answer: '30 km/hr',
    explanation: 'Total distance = 60 + 90 = 150 km. Total time = 2 + 3 = 5 hours. Average speed = 150 / 5 = 30 km/hr.'
  }
]

export const timeAndWorkQuestions = [
  {
    question: 'A can complete a work in 10 days. How much work does A complete in one day?',
    options: ['1/5', '1/10', '1/15', '1/20'],
    answer: '1/10',
    explanation: 'One day work = 1 / Total days = 1/10.'
  },
  {
    question: 'A can complete a work in 12 days. How much work does A complete in one day?',
    options: ['1/6', '1/10', '1/12', '1/15'],
    answer: '1/12',
    explanation: 'One day work = 1/12 of the total work.'
  },
  {
    question: 'A can complete a work in 10 days and B in 15 days. How many days will they take together?',
    options: ['5 days', '6 days', '8 days', '10 days'],
    answer: '6 days',
    explanation: 'Combined one-day work = 1/10 + 1/15 = 1/6. So they take 6 days.'
  },
  {
    question: 'A can complete a work in 20 days. How many days will 4 workers of equal efficiency take?',
    options: ['4 days', '5 days', '10 days', '16 days'],
    answer: '5 days',
    explanation: 'More workers reduce the time. Time = 20/4 = 5 days.'
  },
  {
    question: 'If a person completes 1/5 of a work in one day, how many days are needed to complete the whole work?',
    options: ['3 days', '4 days', '5 days', '10 days'],
    answer: '5 days',
    explanation: 'Total time = 1 ÷ (1/5) = 5 days.'
  },
  {
    question: 'A can complete a work in 8 days. B can complete the same work in 8 days. How many days will they take together?',
    options: ['2 days', '4 days', '6 days', '8 days'],
    answer: '4 days',
    explanation: 'Combined one-day work = 1/8 + 1/8 = 1/4. So they take 4 days.'
  },
  {
    question: 'A completes a work in 6 days. What fraction of the work will A complete in 2 days?',
    options: ['1/6', '1/3', '1/2', '2/3'],
    answer: '1/3',
    explanation: 'One-day work = 1/6. In 2 days, work = 2 × 1/6 = 1/3.'
  },
  {
    question: 'A and B together complete a work in 4 days. What is their combined one-day work?',
    options: ['1/2', '1/3', '1/4', '1/5'],
    answer: '1/4',
    explanation: 'One-day work = 1 / 4 = 1/4.'
  },
  {
    question: 'If 6 workers complete a job in 10 days, how many days will 12 workers take at the same efficiency?',
    options: ['2 days', '5 days', '10 days', '20 days'],
    answer: '5 days',
    explanation: 'Total work = 6 × 10 = 60 worker-days. Time for 12 workers = 60/12 = 5 days.'
  },
  {
    question: 'A can complete a work in 15 days and B in 30 days. How many days will they take together?',
    options: ['5 days', '10 days', '15 days', '20 days'],
    answer: '10 days',
    explanation: 'Combined one-day work = 1/15 + 1/30 = 3/30 = 1/10. So they take 10 days.'
  }
]

export const timeSpeedDistanceQuestions = [
  {
    question: 'A car travels 120 km in 2 hours. Find its speed.',
    options: ['40 km/hr', '50 km/hr', '60 km/hr', '70 km/hr'],
    answer: '60 km/hr',
    explanation: 'Speed = Distance / Time = 120 / 2 = 60 km/hr.'
  },
  {
    question: 'A bus travels 150 km in 3 hours. Find its average speed.',
    options: ['30 km/hr', '40 km/hr', '50 km/hr', '60 km/hr'],
    answer: '50 km/hr',
    explanation: 'Speed = 150 / 3 = 50 km/hr.'
  },
  {
    question: 'A person travels at 40 km/hr for 3 hours. Find the distance.',
    options: ['100 km', '110 km', '120 km', '130 km'],
    answer: '120 km',
    explanation: 'Distance = Speed × Time = 40 × 3 = 120 km.'
  },
  {
    question: 'A train travels 240 km at 60 km/hr. Find the time taken.',
    options: ['2 hours', '3 hours', '4 hours', '5 hours'],
    answer: '4 hours',
    explanation: 'Time = Distance / Speed = 240 / 60 = 4 hours.'
  },
  {
    question: 'Convert 36 km/hr into m/s.',
    options: ['5 m/s', '10 m/s', '15 m/s', '20 m/s'],
    answer: '10 m/s',
    explanation: '36 × 5/18 = 10 m/s.'
  },
  {
    question: 'Convert 20 m/s into km/hr.',
    options: ['36 km/hr', '54 km/hr', '72 km/hr', '90 km/hr'],
    answer: '72 km/hr',
    explanation: '20 × 18/5 = 72 km/hr.'
  },
  {
    question: 'A bike travels 90 km in 2 hours. Find its average speed.',
    options: ['35 km/hr', '40 km/hr', '45 km/hr', '50 km/hr'],
    answer: '45 km/hr',
    explanation: 'Average speed = Total distance / Total time = 90 / 2 = 45 km/hr.'
  },
  {
    question: 'A person walks at 5 km/hr for 4 hours. How far does the person travel?',
    options: ['10 km', '15 km', '20 km', '25 km'],
    answer: '20 km',
    explanation: 'Distance = Speed × Time = 5 × 4 = 20 km.'
  },
  {
    question: 'A car covers 180 km at a speed of 45 km/hr. How long does it take?',
    options: ['2 hours', '3 hours', '4 hours', '5 hours'],
    answer: '4 hours',
    explanation: 'Time = Distance / Speed = 180 / 45 = 4 hours.'
  },
  {
    question: 'A vehicle travels 100 km in 2 hours and another 100 km in 3 hours. Find its average speed for the whole journey.',
    options: ['30 km/hr', '35 km/hr', '40 km/hr', '50 km/hr'],
    answer: '40 km/hr',
    explanation: 'Total distance = 200 km. Total time = 5 hours. Average speed = 200 / 5 = 40 km/hr.'
  }
]

export const problemsOnAgesQuestions = [
  {
    question: 'Ravi is 20 years old. What will his age be after 5 years?',
    options: ['23 years', '24 years', '25 years', '26 years'],
    answer: '25 years',
    explanation: 'Future age = Present age + 5 = 20 + 5 = 25 years.'
  },
  {
    question: 'Priya is 18 years old. What was her age 4 years ago?',
    options: ['12 years', '13 years', '14 years', '15 years'],
    answer: '14 years',
    explanation: 'Past age = Present age - 4 = 18 - 4 = 14 years.'
  },
  {
    question: 'A father is 40 years old and his son is 10 years old. Find the difference between their ages.',
    options: ['20 years', '25 years', '30 years', '35 years'],
    answer: '30 years',
    explanation: 'Age difference = 40 - 10 = 30 years.'
  },
  {
    question: 'The present age of a person is 25 years. What will be the age after 10 years?',
    options: ['30 years', '35 years', '40 years', '45 years'],
    answer: '35 years',
    explanation: 'Future age = 25 + 10 = 35 years.'
  },
  {
    question: 'A mother is 36 years old and her daughter is 12 years old. How many times is the mother’s age compared to her daughter’s age?',
    options: ['2 times', '3 times', '4 times', '5 times'],
    answer: '3 times',
    explanation: '36 / 12 = 3. The mother is 3 times as old as her daughter.'
  },
  {
    question: 'The sum of the ages of A and B is 30 years. If A is 18 years old, find B’s age.',
    options: ['10 years', '12 years', '14 years', '16 years'],
    answer: '12 years',
    explanation: 'B’s age = 30 - 18 = 12 years.'
  },
  {
    question: 'A person is 15 years old. What will be the person’s age after 8 years?',
    options: ['21 years', '22 years', '23 years', '24 years'],
    answer: '23 years',
    explanation: 'Future age = 15 + 8 = 23 years.'
  },
  {
    question: 'The ratio of the ages of A and B is 2:3. If A is 20 years old, find B’s age.',
    options: ['25 years', '30 years', '35 years', '40 years'],
    answer: '30 years',
    explanation: '2 parts = 20, so 1 part = 10. B’s age = 3 × 10 = 30 years.'
  },
  {
    question: 'A father is 3 times as old as his son. If the son is 10 years old, find the father’s age.',
    options: ['20 years', '25 years', '30 years', '35 years'],
    answer: '30 years',
    explanation: 'Father’s age = 3 × 10 = 30 years.'
  },
  {
    question: 'The present age of a person is 30 years. What was the person’s age 6 years ago?',
    options: ['22 years', '23 years', '24 years', '25 years'],
    answer: '24 years',
    explanation: 'Past age = Present age - 6 = 30 - 6 = 24 years.'
  }
]

export const permutationsCombinationsQuestions = [
  {
    question: 'How many ways can 3 different books be arranged?',
    options: ['3', '6', '9', '12'],
    answer: '6',
    explanation: 'Number of arrangements = 3! = 3 × 2 × 1 = 6.'
  },
  {
    question: 'How many ways can 2 students be selected from 5 students?',
    options: ['5', '10', '15', '20'],
    answer: '10',
    explanation: '5C2 = 5! / (2! × 3!) = 10.'
  },
  {
    question: 'What is the value of 4! (4 factorial)?',
    options: ['12', '16', '24', '36'],
    answer: '24',
    explanation: '4! = 4 × 3 × 2 × 1 = 24.'
  },
  {
    question: 'What is the value of 0!?',
    options: ['0', '1', 'Undefined', '10'],
    answer: '1',
    explanation: 'By definition, 0! = 1.'
  },
  {
    question: 'How many ways can 2 letters be arranged from A, B and C without repetition?',
    options: ['3', '6', '9', '12'],
    answer: '6',
    explanation: '3P2 = 3! / (3-2)! = 3 × 2 = 6.'
  },
  {
    question: 'Which concept is used when order is important?',
    options: ['Combination', 'Permutation', 'Addition', 'Division'],
    answer: 'Permutation',
    explanation: 'Permutation is used for arrangements where order matters.'
  },
  {
    question: 'Which concept is used when order is not important?',
    options: ['Permutation', 'Combination', 'Multiplication', 'Factorial'],
    answer: 'Combination',
    explanation: 'Combination is used for selections where order does not matter.'
  },
  {
    question: 'How many ways can 2 students be selected from 4 students?',
    options: ['4', '5', '6', '8'],
    answer: '6',
    explanation: '4C2 = 4! / (2! × 2!) = 6.'
  },
  {
    question: 'Find the value of 5P2.',
    options: ['10', '15', '20', '25'],
    answer: '20',
    explanation: '5P2 = 5! / (5-2)! = 5 × 4 = 20.'
  },
  {
    question: 'Find the value of 5C2.',
    options: ['5', '10', '15', '20'],
    answer: '10',
    explanation: '5C2 = 5! / (2! × 3!) = 10.'
  }
]
