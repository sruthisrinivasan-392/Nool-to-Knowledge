
import { useParams } from 'react-router-dom'
import LearningLayout from '../components/LearningLayout'
import { cBasicTopics } from './CBasic'

function CBasicLesson() {
  const { topicSlug } = useParams()

  const selectedTopic = cBasicTopics.find(
    (item) => item.path.endsWith(topicSlug)
  )

  return (
    <LearningLayout
      title={selectedTopic?.title || 'C Programming - Basic'}
      subjectName="C Programming - Basic"
      topics={cBasicTopics}
      progressKey="prepai-c-basic-progress"
    >
      <div className="lesson-content">

        {/* INTRODUCTION TO C */}
        {topicSlug === 'introduction' && (
          <>
            <h2>Introduction to C Programming</h2>

            <p>
              C is a general-purpose programming language developed
              by Dennis Ritchie at Bell Laboratories in the early
              1970s. It is widely used for system programming,
              embedded systems and application development.
            </p>

            <h2>Why Should We Learn C?</h2>

            <ul>
              <li>C helps develop logical and problem-solving skills.</li>
              <li>It is used in embedded systems and microcontrollers.</li>
              <li>It helps us understand memory and pointers.</li>
              <li>It provides a strong foundation for learning other programming languages.</li>
              <li>Many technical interviews include C programming questions.</li>
            </ul>

            <h2>Features of C</h2>

            <ul>
              <li><strong>Simple:</strong> C has a relatively small set of keywords.</li>
              <li><strong>Fast:</strong> C programs can execute efficiently.</li>
              <li><strong>Portable:</strong> C programs can be adapted to different platforms.</li>
              <li><strong>Structured:</strong> Programs can be divided into functions.</li>
              <li><strong>Memory Management:</strong> C provides direct memory access through pointers.</li>
            </ul>

            <h2>First C Program</h2>

            <p>Let's write our first C program.</p>

            <pre>
              <code>{`#include <stdio.h>

int main() {
    printf("Hello, World!");
    return 0;
}`}</code>
            </pre>

            <h2>Program Explanation</h2>

            <ul>
              <li><strong>#include &lt;stdio.h&gt;:</strong> Includes the standard input/output library.</li>
              <li><strong>int main():</strong> The main function where program execution begins.</li>
              <li><strong>{'{' } and {'}'}:</strong> Mark the beginning and end of the function body.</li>
              <li><strong>printf():</strong> Displays output on the screen.</li>
              <li><strong>return 0:</strong> Indicates successful program termination.</li>
            </ul>

            <h2>Expected Output</h2>

            <pre>
              <code>Hello, World!</code>
            </pre>

            <h2>Important Points to Remember</h2>

            <ul>
              <li>C is case-sensitive.</li>
              <li>Most C statements end with a semicolon (;).</li>
              <li>Program execution starts from the main function.</li>
              <li>Text inside double quotation marks is treated as a string.</li>
            </ul>

            <h2>Practice Yourself</h2>

            <p>
              Try writing a C program that displays your name
              and college name using printf().
            </p>
          </>
        )}

        {/* STRUCTURE OF A C PROGRAM */}
        {topicSlug === 'program-structure' && (
          <>
            <h2>Structure of a C Program</h2>

            <p>
              Every C program follows a basic structure. It contains
              header files, the main() function, declarations,
              statements and a return statement.
            </p>

            <h2>Basic Structure</h2>

            <pre><code>{`#include <stdio.h>

int main() {
    // Variable declaration
    int number = 10;

    // Output statement
    printf("%d", number);

    return 0;
}`}</code></pre>

            <h2>Parts of a C Program</h2>

            <ol>
              <li><strong>Documentation Section:</strong> Contains comments describing the program.</li>
              <li><strong>Preprocessor Section:</strong> Includes header files using #include.</li>
              <li><strong>Global Declaration:</strong> Declares variables and functions outside main().</li>
              <li><strong>main() Function:</strong> The starting point of program execution.</li>
              <li><strong>Variable Declaration:</strong> Defines variables used in the program.</li>
              <li><strong>Executable Statements:</strong> Contains instructions executed by the program.</li>
              <li><strong>return 0:</strong> Indicates successful program completion.</li>
            </ol>

            <h2>Output</h2>
            <pre><code>10</code></pre>

            <h2>Important Points</h2>
            <ul>
              <li>C is case-sensitive.</li>
              <li>Every statement usually ends with a semicolon (;).</li>
              <li>The main() function is required in a standard C program.</li>
              <li>Curly braces define a block of code.</li>
            </ul>

            <h2>Practice Yourself</h2>
            <p>
              Write a C program using the basic structure that displays
              your name and age.
            </p>
          </>
        )}
    
        {/* KEYWORDS AND IDENTIFIERS */}
        {topicSlug === 'keywords-identifiers' && (
          <>
            <h2>Keywords and Identifiers in C</h2>

            <p>
              In C programming, keywords are reserved words with
              special meanings. Identifiers are names given to
              variables, functions and other program elements.
            </p>

            <h2>1. Keywords</h2>
            <p>
              Keywords are predefined words that have specific
              meanings in the C language. They cannot be used as
              variable or function names.
            </p>

            <h3>Examples of Keywords</h3>
            <pre><code>{`int
float
char
if
else
while
for
return
void
switch`}</code></pre>

            <h2>2. Identifiers</h2>
            <p>
              Identifiers are user-defined names used to identify
              variables, functions and arrays.
            </p>

            <h3>Example</h3>
            <pre><code>{`int age = 20;
float salary = 25000.50;
char grade = 'A';`}</code></pre>

            <p>
              Here, age, salary and grade are identifiers.
            </p>

            <h2>Rules for Naming Identifiers</h2>
            <ul>
              <li>An identifier can contain letters, digits and underscores.</li>
              <li>It must begin with a letter or underscore.</li>
              <li>It cannot begin with a digit.</li>
              <li>Spaces are not allowed.</li>
              <li>Keywords cannot be used as identifiers.</li>
              <li>C is case-sensitive. For example, age and Age are different.</li>
            </ul>

            <h2>Valid and Invalid Identifiers</h2>
            <ul>
              <li>Valid: studentName, age, total_marks, number1</li>
              <li>Invalid: 1number, student name, int, total-marks</li>
            </ul>

            <h2>Important Difference</h2>
            <ul>
              <li><strong>Keyword:</strong> A reserved word in C.</li>
              <li><strong>Identifier:</strong> A name created by the programmer.</li>
            </ul>

            <h2>Practice Yourself</h2>
            <p>
              Create three valid variable names and identify three
              invalid variable names.
            </p>
          </>
        )}

        {/* VARIABLES AND CONSTANTS */}
        {topicSlug === 'variables-constants' && (
          <>
            <h2>Variables and Constants in C</h2>

            <p>
              Variables and constants are used to store data in a C
              program. A variable can change its value during program
              execution, whereas a constant cannot be changed.
            </p>

            <h2>1. Variables</h2>
            <p>
              A variable is a named memory location used to store data.
            </p>

            <h3>Syntax</h3>
            <pre><code>{`data_type variable_name = value;`}</code></pre>

            <h3>Example</h3>
            <pre><code>{`#include <stdio.h>

int main() {
    int age = 20;
    age = 21;

    printf("Age = %d", age);

    return 0;
}`}</code></pre>

            <h3>Output</h3>
            <pre><code>Age = 21</code></pre>

            <h2>2. Constants</h2>
            <p>
              A constant is a fixed value that cannot be modified
              during program execution.
            </p>

            <h3>Using the const Keyword</h3>
            <pre><code>{`#include <stdio.h>

int main() {
    const float PI = 3.14;

    printf("PI = %.2f", PI);

    return 0;
}`}</code></pre>

            <h3>Output</h3>
            <pre><code>PI = 3.14</code></pre>

            <h2>Types of Variables</h2>
            <ul>
              <li>Local variable</li>
              <li>Global variable</li>
              <li>Static variable</li>
              <li>External variable</li>
            </ul>

            <h2>Difference Between Variables and Constants</h2>
            <ul>
              <li><strong>Variable:</strong> Its value can be changed.</li>
              <li><strong>Constant:</strong> Its value cannot be changed after initialization.</li>
            </ul>

            <h2>Important Points</h2>
            <ul>
              <li>Every variable must have a data type.</li>
              <li>Variables should have meaningful names.</li>
              <li>The const keyword is used to declare read-only variables.</li>
              <li>Constants help prevent accidental changes to fixed values.</li>
            </ul>

            <h2>Practice Yourself</h2>
            <p>
              Write a C program that stores your age in a variable
              and the value of PI in a constant, then displays both.
            </p>
          </>
        )}

        {/* DATA TYPES */}
        {topicSlug === 'data-types' && (
          <>
            <h2>Data Types in C</h2>

            <p>
              A data type specifies what kind of value a variable
              can store, such as an integer, decimal number or
              character.
            </p>

            <h2>1. Basic Data Types</h2>
            <ul>
              <li><strong>int:</strong> Stores whole numbers.</li>
              <li><strong>float:</strong> Stores decimal numbers.</li>
              <li><strong>double:</strong> Stores decimal numbers with more precision than float.</li>
              <li><strong>char:</strong> Stores a single character.</li>
            </ul>

            <h2>2. Example Program</h2>
            <pre><code>{`#include <stdio.h>

int main() {
    int age = 20;
    float height = 5.6f;
    double salary = 25000.75;
    char grade = 'A';

    printf("Age = %d\\n", age);
    printf("Height = %.1f\\n", height);
    printf("Salary = %.2lf\\n", salary);
    printf("Grade = %c\\n", grade);

    return 0;
}`}</code></pre>

            <h2>Output</h2>
            <pre><code>{`Age = 20
Height = 5.6
Salary = 25000.75
Grade = A`}</code></pre>

            <h2>3. Format Specifiers</h2>
            <ul>
              <li><strong>%d:</strong> Integer</li>
              <li><strong>%f:</strong> Float</li>
              <li><strong>%lf:</strong> Double in scanf (printf uses %f for double).</li>
              <li><strong>%c:</strong> Character</li>
              <li><strong>%s:</strong> String</li>
            </ul>

            <h2>4. Other Categories of Data Types</h2>
            <ul>
              <li><strong>Derived:</strong> Arrays, pointers and functions.</li>
              <li><strong>User-defined:</strong> Structures, unions, enumerations and typedef.</li>
              <li><strong>Void:</strong> Represents the absence of a value.</li>
            </ul>

            <h2>5. Important Points</h2>
            <ul>
              <li>Choose a data type based on the value you need to store.</li>
              <li>Data type sizes can depend on the compiler and system.</li>
              <li>A character constant is written inside single quotes.</li>
              <li>A string is written inside double quotes.</li>
            </ul>

            <h2>Practice Yourself</h2>
            <p>
              Declare variables to store your age, percentage,
              name's first initial and salary. Display all four values.
            </p>
          </>
        )}

        {/* INPUT AND OUTPUT */}
        {topicSlug === 'input-output' && (
          <>
            <h2>Input and Output in C</h2>

            <p>
              Input and output operations allow users to interact
              with a C program. We use scanf() to receive input and
              printf() to display output.
            </p>

            <h2>1. Output Using printf()</h2>
            <p>
              The printf() function displays information on the screen.
            </p>

            <h3>Example</h3>
            <pre><code>{`#include <stdio.h>

int main() {
    printf("Welcome to C Programming!");
    return 0;
}`}</code></pre>

            <h3>Output</h3>
            <pre><code>Welcome to C Programming!</code></pre>

            <h2>2. Input Using scanf()</h2>
            <p>
              The scanf() function reads input entered by the user.
              The & operator is commonly used to provide the address
              of a variable.
            </p>

            <h3>Example</h3>
            <pre><code>{`#include <stdio.h>

int main() {
    int age;

    printf("Enter your age: ");
    scanf("%d", &age);

    printf("Your age is %d", age);

    return 0;
}`}</code></pre>

            <h3>Sample Output</h3>
            <pre><code>{`Enter your age: 20
Your age is 20`}</code></pre>

            <h2>3. Common Format Specifiers</h2>
            <ul>
              <li><strong>%d:</strong> Integer</li>
              <li><strong>%f:</strong> Float</li>
              <li><strong>%lf:</strong> Double in scanf()</li>
              <li><strong>%c:</strong> Character</li>
              <li><strong>%s:</strong> String</li>
            </ul>

            <h2>4. Escape Sequences</h2>
            <ul>
              <li><strong>\\n:</strong> Moves to a new line.</li>
              <li><strong>\\t:</strong> Adds a horizontal tab.</li>
              <li><strong>\\\\:</strong> Prints a backslash.</li>
              <li><strong>\\\"</strong> Prints a double quotation mark.</li>
            </ul>

            <h2>5. Important Points</h2>
            <ul>
              <li>printf() is used for output.</li>
              <li>scanf() is used for input.</li>
              <li>Use the correct format specifier for each data type.</li>
              <li>Use & with scanf() for ordinary variables such as int and float.</li>
            </ul>

            <h2>Practice Yourself</h2>
            <p>
              Write a C program that accepts two numbers from the
              user and displays both numbers.
            </p>
          </>
        )}

        {/* OPERATORS */}
        {topicSlug === 'operators' && (
          <>
            <h2>Operators in C</h2>

            <p>
              Operators are special symbols used to perform
              operations on variables and values.
            </p>

            <h2>1. Arithmetic Operators</h2>
            <p>Used for mathematical calculations.</p>
            <ul>
              <li>+ Addition</li>
              <li>- Subtraction</li>
              <li>* Multiplication</li>
              <li>/ Division</li>
              <li>% Modulus (remainder)</li>
            </ul>

            <h2>2. Relational Operators</h2>
            <p>Used to compare two values.</p>
            <ul>
              <li>== Equal to</li>
              <li>!= Not equal to</li>
              <li>&gt; Greater than</li>
              <li>&lt; Less than</li>
              <li>&gt;= Greater than or equal to</li>
              <li>&lt;= Less than or equal to</li>
            </ul>

            <h2>3. Logical Operators</h2>
            <ul>
              <li>&& Logical AND</li>
              <li>|| Logical OR</li>
              <li>! Logical NOT</li>
            </ul>

            <h2>4. Assignment Operators</h2>
            <ul>
              <li>= Assign</li>
              <li>+= Add and assign</li>
              <li>-= Subtract and assign</li>
              <li>*= Multiply and assign</li>
              <li>/= Divide and assign</li>
            </ul>

            <h2>5. Increment and Decrement Operators</h2>
            <ul>
              <li>++ Increments a value by 1.</li>
              <li>-- Decrements a value by 1.</li>
            </ul>

            <h2>6. Example Program</h2>
            <pre><code>{`#include <stdio.h>

int main() {
    int a = 10, b = 3;

    printf("Addition = %d\\n", a + b);
    printf("Subtraction = %d\\n", a - b);
    printf("Multiplication = %d\\n", a * b);
    printf("Division = %d\\n", a / b);
    printf("Remainder = %d\\n", a % b);

    return 0;
}`}</code></pre>

            <h2>Output</h2>
            <pre><code>{`Addition = 13
Subtraction = 7
Multiplication = 30
Division = 3
Remainder = 1`}</code></pre>

            <h2>7. Important Points</h2>
            <ul>
              <li>Integer division removes the fractional part.</li>
              <li>Relational and logical expressions produce 1 (true) or 0 (false).</li>
              <li>Use parentheses to make complex expressions easier to understand.</li>
            </ul>

            <h2>Practice Yourself</h2>
            <p>
              Write a program that accepts two integers and performs
              addition, subtraction, multiplication and modulus operations.
            </p>
          </>
        )}

        {/* TYPE CONVERSION */}
        {topicSlug === 'type-conversion' && (
          <>
            <h2>Type Conversion in C</h2>

            <p>
              Type conversion means changing a value from one data
              type to another data type.
            </p>

            <h2>1. Implicit Type Conversion</h2>
            <p>
              Implicit conversion happens automatically by the
              compiler when different data types are used together.
            </p>

            <h3>Example</h3>
            <pre><code>{`#include <stdio.h>

int main() {
    int number = 10;
    float result;

    result = number;

    printf("Result = %.2f", result);

    return 0;
}`}</code></pre>

            <h3>Output</h3>
            <pre><code>Result = 10.00</code></pre>

            <h2>2. Explicit Type Conversion (Type Casting)</h2>
            <p>
              Explicit conversion is performed manually by the
              programmer using the type casting operator.
            </p>

            <h3>Syntax</h3>
            <pre><code>{`(data_type) expression`}</code></pre>

            <h3>Example</h3>
            <pre><code>{`#include <stdio.h>

int main() {
    int a = 10, b = 3;
    float result;

    result = (float)a / b;

    printf("Result = %.2f", result);

    return 0;
}`}</code></pre>

            <h3>Output</h3>
            <pre><code>Result = 3.33</code></pre>

            <h2>3. Difference Between Implicit and Explicit Conversion</h2>
            <ul>
              <li><strong>Implicit:</strong> Conversion happens automatically.</li>
              <li><strong>Explicit:</strong> Conversion is performed manually using type casting.</li>
            </ul>

            <h2>4. Important Points</h2>
            <ul>
              <li>Type conversion changes how a value is represented or used.</li>
              <li>Converting a float to an int discards the fractional part.</li>
              <li>Type casting helps control the result of arithmetic operations.</li>
            </ul>

            <h2>Practice Yourself</h2>
            <p>
              Write a C program to divide two integers and display
              the result as a decimal using type casting.
            </p>
          </>
        )}

        {/* CONDITIONAL STATEMENTS */}
        {topicSlug === 'conditional-statements' && (
          <>
            <h2>Conditional Statements in C</h2>

            <p>
              Conditional statements are used to make decisions in
              a program. They execute different blocks of code
              depending on whether a condition is true or false.
            </p>

            <h2>1. if Statement</h2>
            <p>Executes a block when the condition is true.</p>

            <pre><code>{`if (condition) {
    // Statements
}`}</code></pre>

            <h3>Example</h3>
            <pre><code>{`#include <stdio.h>

int main() {
    int age = 20;

    if (age >= 18) {
        printf("Eligible to vote");
    }

    return 0;
}`}</code></pre>

            <h3>Output</h3>
            <pre><code>Eligible to vote</code></pre>

            <h2>2. if-else Statement</h2>
            <p>Executes one block if true and another block if false.</p>

            <pre><code>{`if (condition) {
    // True block
} else {
    // False block
}`}</code></pre>

            <h2>3. else-if Ladder</h2>
            <p>Checks multiple conditions one after another.</p>

            <pre><code>{`if (condition1) {
    // First block
} else if (condition2) {
    // Second block
} else {
    // Default block
}`}</code></pre>

            <h3>Example: Find Grade</h3>
            <pre><code>{`#include <stdio.h>

int main() {
    int mark = 85;

    if (mark >= 90) {
        printf("Grade A");
    } else if (mark >= 75) {
        printf("Grade B");
    } else if (mark >= 50) {
        printf("Grade C");
    } else {
        printf("Fail");
    }

    return 0;
}`}</code></pre>

            <h3>Output</h3>
            <pre><code>Grade B</code></pre>

            <h2>4. Nested if Statement</h2>
            <p>
              An if statement placed inside another if statement
              is called a nested if.
            </p>

            <h2>5. switch Statement</h2>
            <p>
              The switch statement selects one block from multiple
              choices based on an expression's value.
            </p>

            <pre><code>{`switch (choice) {
    case 1:
        printf("One");
        break;
    case 2:
        printf("Two");
        break;
    default:
        printf("Invalid choice");
}`}</code></pre>

            <h2>6. Important Points</h2>
            <ul>
              <li>Use if for a single condition.</li>
              <li>Use if-else for two possible outcomes.</li>
              <li>Use else-if for multiple conditions.</li>
              <li>Use switch for multiple fixed choices.</li>
              <li>The break statement prevents fall-through in a switch.</li>
            </ul>

            <h2>Practice Yourself</h2>
            <p>
              Write a C program to check whether a number entered
              by the user is positive, negative or zero.
            </p>
          </>
        )}

        {/* LOOPS */}
        {topicSlug === 'loops' && (
          <>
            <h2>Loops in C</h2>

            <p>
              Loops are used to execute a block of code repeatedly
              until a specified condition becomes false.
            </p>

            <h2>1. for Loop</h2>
            <p>
              A for loop is commonly used when the number of
              repetitions is known.
            </p>

            <h3>Syntax</h3>
            <pre><code>{`for (initialization; condition; update) {
    // Statements
}`}</code></pre>

            <h3>Example</h3>
            <pre><code>{`#include <stdio.h>

int main() {
    int i;

    for (i = 1; i <= 5; i++) {
        printf("%d\\n", i);
    }

    return 0;
}`}</code></pre>

            <h3>Output</h3>
            <pre><code>{`1
2
3
4
5`}</code></pre>

            <h2>2. while Loop</h2>
            <p>
              A while loop checks the condition before executing
              the loop body.
            </p>

            <pre><code>{`while (condition) {
    // Statements
}`}</code></pre>

            <h3>Example</h3>
            <pre><code>{`int i = 1;

while (i <= 5) {
    printf("%d\\n", i);
    i++;
}`}</code></pre>

            <h2>3. do-while Loop</h2>
            <p>
              A do-while loop executes the loop body at least once
              because the condition is checked after execution.
            </p>

            <pre><code>{`do {
    // Statements
} while (condition);`}</code></pre>

            <h3>Example</h3>
            <pre><code>{`int i = 1;

do {
    printf("%d\\n", i);
    i++;
} while (i <= 5);`}</code></pre>

            <h2>4. Difference Between Loops</h2>
            <ul>
              <li><strong>for:</strong> Useful when repetitions are known.</li>
              <li><strong>while:</strong> Checks the condition before execution.</li>
              <li><strong>do-while:</strong> Executes at least once before checking the condition.</li>
            </ul>

            <h2>5. Loop Control Statements</h2>
            <ul>
              <li><strong>break:</strong> Immediately terminates the loop.</li>
              <li><strong>continue:</strong> Skips the current iteration and moves to the next iteration.</li>
            </ul>

            <h2>6. Important Points</h2>
            <ul>
              <li>Always make sure the loop condition eventually becomes false.</li>
              <li>Update the loop variable to avoid an infinite loop.</li>
              <li>Loops can be nested inside other loops.</li>
            </ul>

            <h2>Practice Yourself</h2>
            <p>
              Write a C program to print the multiplication table
              of a number entered by the user using a for loop.
            </p>
          </>
        )}

      </div>
    </LearningLayout>
  )
}

export default CBasicLesson