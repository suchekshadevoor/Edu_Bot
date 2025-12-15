import { Note } from './types';

export const MOCK_NOTES: Note[] = [
  // Standard 1
  {
    id: 'std-1-math-1',
    standard: 1,
    subject: 'Mathematics',
    topic: 'Counting 1 to 10',
    title: 'Learning to Count',
    content: 'Counting is the first step in math! We learn numbers to know "how many." Let\'s count the numbers from one to ten: 1 (One), 2 (Two), 3 (Three), 4 (Four), 5 (Five), 6 (Six), 7 (Seven), 8 (Eight), 9 (Nine), 10 (Ten). Practice counting objects around you, like pencils, books, and friends!'
  },
  {
    id: 'std-1-math-2',
    standard: 1,
    subject: 'Mathematics',
    topic: 'Basic Shapes',
    title: 'Recognizing Shapes',
    content: 'Shapes are all around us! A circle is round like a ball. A square has four equal sides like a chess board. A triangle has three sides. A rectangle has four sides, but two are longer, like a door. Look around and find different shapes!'
  },
  {
    id: 'std-1-english-1',
    standard: 1,
    subject: 'English',
    topic: 'The Alphabet',
    title: 'The ABCs',
    content: 'The English alphabet has 26 letters. Each letter has a big form (capital letter) and a small form (small letter). For example, A and a. Learning the alphabet helps us read and write words. Let\'s sing the ABC song to remember them all!'
  },
  {
    id: 'std-1-evs-1',
    standard: 1,
    subject: 'Environmental Science',
    topic: 'My Body',
    title: 'Parts of My Body',
    content: 'Our body has many parts. We have a head, eyes, ears, nose, and mouth. Our hands help us write and hold things. Our legs help us walk and run. It is important to keep our body clean and healthy.'
  },
  {
    id: 'std-1-evs-2',
    standard: 1,
    subject: 'Environmental Science',
    topic: 'My Family',
    title: 'My Loving Family',
    content: 'A family is a group of people who live together and love each other. We have a father, mother, brothers, and sisters in our family. Grandparents are our parents\' parents. We should love and respect everyone in our family.'
  },
  {
    id: 'std-1-kannada-1',
    standard: 1,
    subject: 'Kannada',
    topic: 'ಅಕ್ಷರಮಾಲೆ',
    title: 'ಕನ್ನಡ ಅಕ್ಷರಮಾಲೆ',
    content: 'ಕನ್ನಡ ಅಕ್ಷರಮಾಲೆಯು ಸ್ವರಗಳು ಮತ್ತು ವ್ಯಂಜನಗಳಿಂದ ಕೂಡಿದೆ. ಅ ದಿಂದ ಔ ವರೆಗೆ ಸ್ವರಗಳು. ಕ ದಿಂದ ಳ ವರೆಗೆ ವ್ಯಂಜನಗಳು. ಅಕ್ಷರಗಳನ್ನು ಚಿತ್ರಗಳೊಂದಿಗೆ ಕಲಿಯುವುದು ಸುಲಭ.'
  },

  // Standard 2
  {
    id: 'std-2-math-1',
    standard: 2,
    subject: 'Mathematics',
    topic: 'Addition and Subtraction',
    title: 'Basic Operations',
    content: 'Addition means putting things together. The sign is +. Subtraction means taking things away. The sign is -. For example, if you have 3 apples and you get 2 more, you have 3 + 2 = 5 apples. If you have 5 apples and you eat 1, you have 5 - 1 = 4 apples left.'
  },
  {
    id: 'std-2-english-1',
    standard: 2,
    subject: 'English',
    topic: 'Simple Sentences',
    title: 'Making Sentences',
    content: 'A sentence is a group of words that makes complete sense. A simple sentence has a subject and a verb. For example: "The dog barks." Here, "dog" is the subject and "barks" is the verb. We start a sentence with a capital letter and end it with a full stop (.).'
  },
  {
    id: 'std-2-evs-1',
    standard: 2,
    subject: 'Environmental Science',
    topic: 'Living and Non-Living Things',
    title: 'What is Alive?',
    content: 'The world is full of things! Some are living, and some are non-living. Living things can breathe, grow, move, and have babies. Examples are plants, animals, and people. Non-living things cannot do these things. Examples are rocks, chairs, and toys.'
  },
  {
    id: 'std-2-evs-2',
    standard: 2,
    subject: 'Environmental Science',
    topic: 'Plants Around Us',
    title: 'Types of Plants',
    content: 'There are many types of plants. Trees are big and strong, like the mango tree. Shrubs are smaller than trees, like the rose plant. Herbs are very small plants, like mint and coriander. Plants are our green friends and give us food and oxygen.'
  },
  {
    id: 'std-2-kannada-1',
    standard: 2,
    subject: 'Kannada',
    topic: 'ಗುಣಿತಾಕ್ಷರಗಳು',
    title: 'ಕನ್ನಡ ಗುಣಿತಾಕ್ಷರಗಳು',
    content: 'ವ್ಯಂಜನಗಳಿಗೆ ಸ್ವರ ಚಿಹ್ನೆಗಳನ್ನು ಸೇರಿಸಿದಾಗ ಗುಣಿತಾಕ್ಷರಗಳು ಉಂಟಾಗುತ್ತವೆ. ಉದಾಹರಣೆಗೆ, ಕ್ + ಆ = ಕಾ. ಇವುಗಳನ್ನು ಕಲಿಯುವುದರಿಂದ ಪದಗಳನ್ನು ಸರಿಯಾಗಿ ಓದಲು ಮತ್ತು ಬರೆಯಲು ಸಾಧ್ಯವಾಗುತ್ತದೆ.'
  },

  // Standard 3
  {
    id: 'std-3-math-1',
    standard: 3,
    subject: 'Mathematics',
    topic: 'Multiplication',
    title: 'Introduction to Multiplication',
    content: 'Multiplication is like adding the same number many times. It\'s a faster way to add! The sign for multiplication is ×. For example, 3 × 4 is the same as adding 3 four times: 3 + 3 + 3 + 3 = 12. Learning multiplication tables helps us solve problems quickly.'
  },
  {
    id: 'std-3-english-1',
    standard: 3,
    subject: 'English',
    topic: 'Punctuation',
    title: 'Using Punctuation Marks',
    content: 'Punctuation marks help us understand sentences correctly. The full stop (.) ends a sentence. The question mark (?) is used at the end of a question. The comma (,) is used to separate items in a list. The exclamation mark (!) is used to show strong feeling.'
  },
   {
    id: 'std-3-evs-1',
    standard: 3,
    subject: 'Environmental Science',
    topic: 'Water',
    title: 'The Importance of Water',
    content: 'Water is very important for all living things. We use water for drinking, cooking, bathing, and cleaning. Plants and animals also need water to live. We get water from rain, rivers, and lakes. We must save water and not waste it.'
  },
  {
    id: 'std-3-social-1',
    standard: 3,
    subject: 'Social Science',
    topic: 'Our State - Karnataka',
    title: 'Knowing Karnataka',
    content: 'We live in the state of Karnataka. Our capital city is Bengaluru. The language we speak is Kannada. Karnataka has many beautiful rivers like Kaveri and Krishna, and famous historical places like Hampi and Mysuru Palace. We celebrate festivals like Dasara and Karnataka Rajyotsava.'
  },
   {
    id: 'std-3-kannada-1',
    standard: 3,
    subject: 'Kannada',
    topic: 'ಒತ್ತಕ್ಷರಗಳು',
    title: 'ಕನ್ನಡ ಒತ್ತಕ್ಷರಗಳು',
    content: 'ಒಂದು ವ್ಯಂಜನದ ಕೆಳಗೆ ಮತ್ತೊಂದು ವ್ಯಂಜನ ಸೇರಿದಾಗ ಒತ್ತಕ್ಷರವಾಗುತ್ತದೆ. ಉದಾಹರಣೆಗೆ: ಅಮ್ಮ, ಅಣ್ಣ. ಇದರಲ್ಲಿ ಸಜಾತಿಯ ಮತ್ತು ವಿಜಾತಿಯ ಒತ್ತಕ್ಷರಗಳು ಎಂಬ ಎರಡು ವಿಧಗಳಿವೆ.'
  },

  // Standard 4
  {
    id: 'std-4-math-1',
    standard: 4,
    subject: 'Mathematics',
    topic: 'Division',
    title: 'Understanding Division',
    content: 'Division means sharing equally. The sign for division is ÷. It is the opposite of multiplication. For example, if we have 12 chocolates to share among 4 friends, each friend gets 12 ÷ 4 = 3 chocolates. The number being divided is the dividend, the number we divide by is the divisor, and the answer is the quotient.'
  },
  {
    id: 'std-4-english-1',
    standard: 4,
    subject: 'English',
    topic: 'Grammar - Nouns',
    title: 'What is a Noun?',
    content: 'A noun is a word that names a person, place, animal, or thing. For example, \'boy\' is a person, \'school\' is a place, \'dog\' is an animal, and \'book\' is a thing. These are all nouns. Nouns are one of the most important parts of a sentence.'
  },
  {
    id: 'gen-science-4-1',
    standard: 4,
    subject: 'Science',
    topic: 'Parts of a Plant',
    title: 'The Anatomy of a Plant',
    content: 'A plant has different parts that help it live and grow. The roots are usually under the ground and help hold the plant in place and absorb water and nutrients from the soil. The stem is like the plant\'s body, supporting the leaves and flowers. The leaves are very important because they make food for the plant using sunlight, air, and water in a process called photosynthesis. The flower is the colorful part that helps the plant make seeds, and the fruit protects the seeds and helps them spread.'
  },
  {
    id: 'std-4-science-2',
    standard: 4,
    subject: 'Science',
    topic: 'Human Body - Digestive System',
    title: 'Our Digestive System',
    content: 'The digestive system helps us break down the food we eat to get energy. It starts in the mouth where we chew food. The food then goes down to the stomach and into the intestines. Nutrients are absorbed, and waste is removed from the body.'
  },
  {
    id: 'std-4-social-1',
    standard: 4,
    subject: 'Social Science',
    topic: 'Our Government',
    title: 'How India is Governed',
    content: 'India is a democracy. This means people choose their leaders by voting. We have a central government in New Delhi for the whole country and state governments for each state. The government makes laws, provides services like schools and hospitals, and protects the country.'
  },
  {
    id: 'std-4-kannada-1',
    standard: 4,
    subject: 'Kannada',
    topic: 'ವಾಕ್ಯ ರಚನೆ',
    title: 'ಸರಳ ವಾಕ್ಯಗಳು',
    content: 'ಪದಗಳನ್ನು ಸರಿಯಾದ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿದಾಗ ವಾಕ್ಯವಾಗುತ್ತದೆ. ಒಂದು ಸರಳ ವಾಕ್ಯದಲ್ಲಿ ಕರ್ತೃ, ಕರ್ಮ, ಮತ್ತು ಕ್ರಿಯಾಪದ ಇರುತ್ತದೆ. ಉದಾಹರಣೆಗೆ: "ರಾಮನು ಶಾಲೆಗೆ ಹೋದನು".'
  },
  
  // Standard 5
  {
    id: 'gen-math-5-1',
    standard: 5,
    subject: 'Mathematics',
    topic: 'Fractions',
    title: 'Introduction to Fractions',
    content: 'A fraction represents a part of a whole. It has two parts: the numerator (the top number) and the denominator (the bottom number). The denominator tells you how many equal parts the whole is divided into, and the numerator tells you how many of those parts you have. For example, in the fraction 1/2, the whole is divided into 2 equal parts, and you have 1 of them. We can add, subtract, multiply, and divide fractions to solve many real-world problems, like sharing a pizza or measuring ingredients for a recipe.'
  },
  {
    id: 'std-5-math-2',
    standard: 5,
    subject: 'Mathematics',
    topic: 'Decimals',
    title: 'Understanding Decimals',
    content: 'Decimals are another way to write fractions. A decimal point separates the whole number part from the fractional part. For example, 0.5 is the same as 1/2. We use decimals every day, especially with money, like ₹10.50.'
  },
  {
    id: 'std-5-english-1',
    standard: 5,
    subject: 'English',
    topic: 'Kinds of Sentences',
    title: 'Types of Sentences',
    content: 'There are four main kinds of sentences. A declarative sentence makes a statement (e.g., "The sky is blue."). An interrogative sentence asks a question (e.g., "What is your name?"). An imperative sentence gives a command (e.g., "Close the door."). An exclamatory sentence expresses strong emotion (e.g., "What a beautiful day!").'
  },
  {
    id: 'std-5-evs-1',
    standard: 5,
    subject: 'Environmental Science',
    topic: 'Food and Health',
    title: 'Why We Need Healthy Food',
    content: 'Food gives us energy to work and play. To be healthy, we need to eat a balanced diet. A balanced diet includes different types of food like carbohydrates (from rice, chapati), proteins (from dal, eggs), vitamins, and minerals (from fruits, vegetables). Eating junk food can make us sick. We should also drink plenty of water.'
  },
  {
    id: 'std-5-social-1',
    standard: 5,
    subject: 'Social Science',
    topic: 'The Globe and Maps',
    title: 'Representing the Earth',
    content: 'A globe is a small model of the Earth. It shows the correct shape and location of continents and oceans. A map is a drawing of the Earth on a flat surface. Maps can show the whole world or a small area like a city. There are different types of maps, like political maps (showing countries) and physical maps (showing mountains and rivers).'
  },
  {
    id: 'std-5-kannada-1',
    standard: 5,
    subject: 'Kannada',
    topic: 'ನಾಮಪದ',
    title: 'ನಾಮಪದ ಎಂದರೇನು?',
    content: 'ವ್ಯಕ್ತಿ, ಸ್ಥಳ, ವಸ್ತು, ಅಥವಾ ಪ್ರಾಣಿಯ ಹೆಸರನ್ನು ಸೂಚಿಸುವ ಪದಕ್ಕೆ ನಾಮಪದ ಎನ್ನುವರು. ಉದಾಹರಣೆಗೆ: ರಾಮ (ವ್ಯಕ್ತಿ), ಬೆಂಗಳೂರು (ಸ್ಥಳ), ಪುಸ್ತಕ (ವಸ್ತು), ನಾಯಿ (ಪ್ರಾಣಿ). ನಾಮಪದಗಳು ವಾಕ್ಯದ ಪ್ರಮುಖ ಭಾಗಗಳಾಗಿವೆ.'
  },
  
  // Standard 6
  {
    id: 'std-6-math-1',
    standard: 6,
    subject: 'Mathematics',
    topic: 'Basic Geometry',
    title: 'Points, Lines, and Angles',
    content: 'Geometry is the study of shapes. A point is an exact location. A line is a straight path of points that continues in both directions. A line segment is a part of a line with two endpoints. An angle is formed when two lines meet. We measure angles in degrees. A right angle is 90 degrees.'
  },
  {
    id: 'std-6-math-2',
    standard: 6,
    subject: 'Mathematics',
    topic: 'Integers',
    title: 'Positive and Negative Numbers',
    content: 'Integers include all whole numbers and their negative counterparts. For example, -3, -2, -1, 0, 1, 2, 3 are all integers. They are used to represent values below zero, like temperature. A number line helps visualize integers.'
  },
  {
    id: 'std-6-english-1',
    standard: 6,
    subject: 'English',
    topic: 'Subject-Verb Agreement',
    title: 'Making Subjects and Verbs Agree',
    content: 'In a sentence, the verb must agree with its subject in number. This means a singular subject takes a singular verb, and a plural subject takes a plural verb. For example: "The bird sings" (singular). "The birds sing" (plural). Getting this right is key to writing correct sentences.'
  },
  {
    id: 'std-6-science-1',
    standard: 6,
    subject: 'Science',
    topic: 'Components of Food',
    title: 'Nutrients in Our Food',
    content: 'The food we eat has different components called nutrients. The major nutrients are carbohydrates, proteins, fats, vitamins, and minerals. Carbohydrates and fats provide energy. Proteins help our body grow. Vitamins help in protecting our body against diseases. A balanced diet has all these nutrients in the right amount.'
  },
  {
    id: 'std-6-science-2',
    standard: 6,
    subject: 'Science',
    topic: 'Electricity and Circuits',
    title: 'Basics of Electricity',
    content: 'An electric circuit is a closed path for electricity to flow. It needs a source of electricity (like a battery), wires to carry the current, and a device that uses electricity (like a bulb). A switch is used to open or close the circuit, turning the device on or off.'
  },
  {
    id: 'std-6-social-1',
    standard: 6,
    subject: 'Social Science',
    topic: 'History - The First Empires',
    title: 'The Mauryan Empire',
    content: 'The Mauryan Empire was one of the first and largest empires in ancient India, established by Chandragupta Maurya. Its most famous ruler was Ashoka the Great, who embraced Buddhism after the Kalinga War. The capital city was Pataliputra (modern-day Patna). The empire was known for its strong central administration and impressive architecture, like the Ashokan pillars.'
  },
  {
    id: 'std-6-social-2',
    standard: 6,
    subject: 'Social Science',
    topic: 'Geography - Our Planet Earth',
    title: 'Motions of the Earth',
    content: 'The Earth has two main motions: rotation and revolution. Rotation is the spinning of the Earth on its axis, which causes day and night. Revolution is the movement of the Earth around the Sun in a fixed path or orbit, which causes the change of seasons.'
  },
  {
    id: 'std-6-kannada-1',
    standard: 6,
    subject: 'Kannada',
    topic: 'ಸರ್ವನಾಮ',
    title: 'ಸರ್ವನಾಮಗಳ ಪರಿಚಯ',
    content: 'ನಾಮಪದದ ಬದಲು ಬಳಸಲಾಗುವ ಪದಕ್ಕೆ ಸರ್ವನಾಮ ಎನ್ನುವರು. ಉದಾಹರಣೆಗೆ: ಅವನು, ಅವಳು, ಅದು, ನಾವು, ನೀವು, ಅವರು. ಸರ್ವನಾಮಗಳು ವಾಕ್ಯಗಳಲ್ಲಿ ನಾಮಪದದ ಪುನರಾವರ್ತನೆಯನ್ನು ತಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ.'
  },

  // Standard 7
  {
    id: 'std-7-math-1',
    standard: 7,
    subject: 'Mathematics',
    topic: 'Integers',
    title: 'Understanding Integers',
    content: 'Integers are a set of whole numbers and their opposites (negative numbers). This includes all positive numbers (1, 2, 3, ...), all negative numbers (-1, -2, -3, ...), and zero (0). We can perform operations like addition, subtraction, multiplication, and division on integers. A number line is a great way to visualize integers and understand how they relate to each other.'
  },
  {
    id: 'std-7-math-2',
    standard: 7,
    subject: 'Mathematics',
    topic: 'Simple Equations',
    title: 'Solving for a Variable',
    content: 'A simple equation is a mathematical statement that two expressions are equal. For example, x + 5 = 12. To solve the equation, we need to find the value of the variable (x) that makes the statement true. In this case, x = 7. We use balancing methods to solve equations.'
  },
  {
    id: 'std-7-english-1',
    standard: 7,
    subject: 'English',
    topic: 'Active and Passive Voice',
    title: 'Understanding Voice in Verbs',
    content: 'In active voice, the subject performs the action (e.g., "The cat chased the mouse."). In passive voice, the subject receives the action (e.g., "The mouse was chased by the cat."). We use passive voice when the action is more important than the person who did it.'
  },
  {
    id: 'std-7-science-1',
    standard: 7,
    subject: 'Science',
    topic: 'Acids, Bases, and Salts',
    title: 'Chemical Nature of Substances',
    content: 'Acids are substances that taste sour, like lemon juice. Bases are substances that feel soapy, like baking soda solution. When an acid and a base react, they neutralize each other to form salt and water. Litmus paper is an indicator used to test if a substance is acidic or basic. Acids turn blue litmus red, and bases turn red litmus blue.'
  },
  {
    id: 'std-7-science-2',
    standard: 7,
    subject: 'Science',
    topic: 'Light',
    title: 'Reflection and Refraction',
    content: 'Light travels in a straight line. Reflection is the bouncing back of light when it hits a surface, like in a mirror. Refraction is the bending of light when it passes from one medium to another, like a pencil appearing bent in a glass of water.'
  },
  {
    id: 'gen-social-7-1',
    standard: 7,
    subject: 'Social Science',
    topic: 'History - The Mughal Empire',
    title: 'Akbar the Great',
    content: 'Akbar, the third Mughal emperor, is often called "Akbar the Great" because of his many achievements. He ruled from 1556 to 1605 and expanded the Mughal Empire to include most of the Indian subcontinent. Akbar was known for his policy of religious tolerance. He welcomed people of all faiths and even started a new religion called Din-i-Ilahi, which combined ideas from different religions. He was also a great patron of art, architecture, and literature, and his court was home to many talented artists and scholars.'
  },
  {
    id: 'std-7-social-2',
    standard: 7,
    subject: 'Social Science',
    topic: 'Civics - Democracy',
    title: 'What is Democracy?',
    content: 'Democracy is a form of government where the rulers are elected by the people. In a democracy, citizens have the right to vote and choose their representatives. Key features include free and fair elections, fundamental rights for citizens, and the rule of law.'
  },
  {
    id: 'std-7-kannada-1',
    standard: 7,
    subject: 'Kannada',
    topic: 'ಸಂಧಿಗಳು',
    title: 'ಕನ್ನಡ ಸಂಧಿಗಳು',
    content: 'ಎರಡು ಅಕ್ಷರಗಳು ಕಾಲವಿಳಂಬವಿಲ್ಲದೆ ಸೇರುವುದಕ್ಕೆ ಸಂಧಿ ಎನ್ನುತ್ತಾರೆ. ಕನ್ನಡದಲ್ಲಿ ಲೋಪ, ಆಗಮ, ಆದೇಶ ಎಂಬ ಮೂರು ವಿಧದ ಸಂಧಿಗಳಿವೆ. ಇವು ಕನ್ನಡ ಪದಗಳು ಸೇರುವಾಗ ಆಗುವ ಬದಲಾವಣೆಗಳನ್ನು ವಿವರಿಸುತ್ತವೆ.'
  },

  // Standard 8
  {
    id: 'std-8-math-1',
    standard: 8,
    subject: 'Mathematics',
    topic: 'Linear Equations in One Variable',
    title: 'Solving for x',
    content: 'An equation is a statement of equality. A linear equation in one variable is an equation which can be written in the form ax + b = c, where a, b, and c are numbers and x is the variable. Solving the equation means finding the value of the variable that makes the equation true. We can solve it by performing the same operations on both sides of the equation to isolate the variable.'
  },
  {
    id: 'std-8-math-2',
    standard: 8,
    subject: 'Mathematics',
    topic: 'Squares and Square Roots',
    title: 'Understanding Squares',
    content: 'The square of a number is the result of multiplying the number by itself. For example, the square of 4 is 4 × 4 = 16. The square root of a number is a value that, when multiplied by itself, gives the original number. The square root of 16 is 4.'
  },
  {
    id: 'gen-english-8-1',
    standard: 8,
    subject: 'English',
    topic: 'Grammar - Tenses',
    title: 'Understanding Tenses',
    content: 'Tenses tell us when an action happens. There are three main tenses: Past, Present, and Future. The Past Tense is used for actions that have already happened (e.g., "I walked to school"). The Present Tense is for actions happening now or that happen regularly (e.g., "I walk to school"). The Future Tense is for actions that will happen later (e.g., "I will walk to school"). Each of these tenses also has different forms like simple, continuous, perfect, and perfect continuous to describe the timing of the action more precisely.'
  },
  {
    id: 'std-8-science-1',
    standard: 8,
    subject: 'Science',
    topic: 'Microorganisms: Friend and Foe',
    title: 'The World of Microbes',
    content: 'Microorganisms, or microbes, are tiny living things that can only be seen with a microscope. They are found everywhere. Some are useful to us (friends), like the bacteria that make curd from milk (Lactobacillus). Others are harmful (foes) and cause diseases, like viruses that cause the common cold. Microbes are classified into four major groups: bacteria, fungi, protozoa, and algae.'
  },
  {
    id: 'std-8-science-2',
    standard: 8,
    subject: 'Science',
    topic: 'Sound',
    title: 'How Sound is Produced',
    content: 'Sound is produced by vibrating objects. It needs a medium (like air, water, or solid) to travel. Sound cannot travel in a vacuum. The human ear can hear sounds within a certain range of frequencies. The loudness of a sound depends on its amplitude.'
  },
  {
    id: 'std-8-social-1',
    standard: 8,
    subject: 'Social Science',
    topic: 'The Indian Constitution',
    title: 'Our Constitution',
    content: 'The Constitution of India is the supreme law of the country. It lays down the framework of the government and the fundamental rights and duties of citizens. It was adopted on 26th November 1949 and came into effect on 26th January 1950, which we celebrate as Republic Day. Dr. B.R. Ambedkar was the chairman of the drafting committee.'
  },
  {
    id: 'std-8-social-2',
    standard: 8,
    subject: 'Social Science',
    topic: 'Natural Resources',
    title: 'Types of Resources',
    content: 'Resources that we get from nature are called natural resources. They can be renewable (like sunlight and wind, which do not run out) or non-renewable (like coal and petroleum, which are limited). We must use our natural resources wisely.'
  },
  {
    id: 'std-8-kannada-1',
    standard: 8,
    subject: 'Kannada',
    topic: 'ಸಮಾಸಗಳು',
    title: 'ಕನ್ನಡದಲ್ಲಿ ಸಮಾಸಗಳು',
    content: 'ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ಪದಗಳು ಸೇರಿ ಒಂದು ಹೊಸ ಪದವಾಗುವುದಕ್ಕೆ ಸಮಾಸ ಎನ್ನುವರು. ಉದಾಹರಣೆಗೆ: ಮರದ + ಕಾಲು = ಮರಗಾಲು. ಸಮಾಸದಲ್ಲಿ ಪೂರ್ವಪದ ಮತ್ತು ಉತ್ತರಪದ ಎಂಬ ಎರಡು ಭಾಗಗಳಿರುತ್ತವೆ. ಕನ್ನಡದಲ್ಲಿ ತತ್ಪುರುಷ, ಕರ್ಮಧಾರಯ, ದ್ವಿಗು, ದ್ವಂದ್ವ ಮುಂತಾದ ಹಲವು ಬಗೆಯ ಸಮಾಸಗಳಿವೆ.'
  },
  
  // Standard 9
  {
    id: 'std-9-math-1',
    standard: 9,
    subject: 'Mathematics',
    topic: 'Number Systems',
    title: 'Rational and Irrational Numbers',
    content: 'The number system is a vast collection of numbers. Natural numbers (1, 2, 3...), whole numbers (0, 1, 2...), and integers (...-1, 0, 1...) are all part of it. Rational numbers can be expressed as a fraction p/q, where q is not zero (e.g., 1/2, -3/4). Irrational numbers cannot be expressed as a simple fraction, and their decimal representation is non-terminating and non-repeating (e.g., √2, π).'
  },
  {
    id: 'std-9-math-2',
    standard: 9,
    subject: 'Mathematics',
    topic: 'Polynomials',
    title: 'Introduction to Polynomials',
    content: 'A polynomial is an expression consisting of variables and coefficients, involving only the operations of addition, subtraction, multiplication, and non-negative integer exponentiation of variables. For example, x² - 4x + 7 is a polynomial. We can classify polynomials based on their degree and the number of terms.'
  },
  {
    id: 'std-9-english-1',
    standard: 9,
    subject: 'English',
    topic: 'Direct and Indirect Speech',
    title: 'Reported Speech',
    content: 'Direct speech reports the exact words someone said, using quotation marks (e.g., He said, "I am busy."). Indirect or reported speech tells what someone said without quoting them directly (e.g., He said that he was busy.). When changing from direct to indirect speech, we often need to change pronouns, tenses, and time/place adverbs.'
  },
  {
    id: 'std-9-science-1',
    standard: 9,
    subject: 'Science',
    topic: 'Gravitation',
    title: 'Newton\'s Law of Gravitation',
    content: 'Sir Isaac Newton stated that every object in the universe attracts every other object with a force. This force is called gravitational force. It depends on the mass of the objects and the distance between them. The Earth\'s gravity is what keeps us on the ground and what makes the Moon orbit the Earth.'
  },
  {
    id: 'std-9-science-2',
    standard: 9,
    subject: 'Science',
    topic: 'Atoms and Molecules',
    title: 'The Building Blocks of Matter',
    content: 'An atom is the smallest particle of an element that can exist. Atoms combine to form molecules. For example, a water molecule (H₂O) is made of two hydrogen atoms and one oxygen atom. This concept is fundamental to understanding chemistry.'
  },
  {
    id: 'std-9-social-1',
    standard: 9,
    subject: 'Social Science',
    topic: 'History - The French Revolution',
    title: 'Causes of the French Revolution',
    content: 'The French Revolution of 1789 was a major event in world history. Key causes included social inequality (the Three Estates system), political absolutism under King Louis XVI, economic crisis due to wars and lavish spending, and the spread of Enlightenment ideas of liberty, equality, and fraternity from philosophers like Rousseau and Voltaire. These factors created widespread discontent, leading to the storming of the Bastille and the overthrow of the monarchy.'
  },
  {
    id: 'std-9-social-2',
    standard: 9,
    subject: 'Social Science',
    topic: 'Geography - Physical Features of India',
    title: 'India\'s Diverse Landforms',
    content: 'India has diverse physical features. The major ones are the Himalayan Mountains in the north, the Northern Plains, the Peninsular Plateau, the Indian Desert, the Coastal Plains, and the Islands. Each region has a unique climate, vegetation, and way of life.'
  },
  {
    id: 'std-9-kannada-1',
    standard: 9,
    subject: 'Kannada',
    topic: 'ಛಂದಸ್ಸು',
    title: 'ಕಾವ್ಯದ ಛಂದಸ್ಸು',
    content: 'ಛಂದಸ್ಸು ಪದ್ಯವನ್ನು ರಚಿಸುವ ನಿಯಮಗಳ ಶಾಸ್ತ್ರ. ಇದರಲ್ಲಿ ಅಕ್ಷರ, ಮಾತ್ರೆ, ಗಣ, ಯತಿ, ಪ್ರಾಸ ಮುಂತಾದ ಅಂಶಗಳು ಬರುತ್ತವೆ. ಕನ್ನಡದಲ್ಲಿ ಅಕ್ಷರಗಣ, ಮಾತ್ರಾಗಣ ಮತ್ತು ಅಂಶಗಣ ಎಂಬ ಮೂರು ಪ್ರಮುಖ ಗಣ ಪದ್ಧತಿಗಳಿವೆ. ಛಂದಸ್ಸಿನ ಜ್ಞಾನವು ಕಾವ್ಯದ ಸೌಂದರ್ಯವನ್ನು ಆಸ್ವಾದಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.'
  },

  // Standard 10
  {
    id: 'kseeb-math-10-1',
    standard: 10,
    subject: 'Mathematics',
    topic: 'Arithmetic Progressions',
    title: 'Introduction to Arithmetic Progressions',
    content: 'An arithmetic progression (AP) is a sequence of numbers such that the difference between the consecutive terms is constant. This constant difference is called the common difference, denoted by \'d\'. For example, the sequence 2, 4, 6, 8, ... is an arithmetic progression with a common difference of 2. The nth term of an AP is given by the formula a_n = a + (n-1)d, where \'a\' is the first term. This chapter covers finding the nth term, the sum of the first n terms, and applications of APs in solving real-life problems as per the KSEEB syllabus.'
  },
  {
    id: 'kseeb-math-10-2',
    standard: 10,
    subject: 'Mathematics',
    topic: 'Triangles',
    title: 'Similar Triangles',
    content: 'This chapter focuses on the properties of triangles, particularly similar triangles. Two triangles are similar if their corresponding angles are equal and their corresponding sides are in the same ratio. Important theorems like the Basic Proportionality Theorem (Thales Theorem) and the Pythagoras Theorem are key parts of this topic.'
  },
  {
    id: 'kseeb-english-10-1',
    standard: 10,
    subject: 'English',
    topic: 'Figures of Speech',
    title: 'Literary Devices',
    content: 'Figures of speech are words or phrases used in a non-literal sense for rhetorical or vivid effect. Common examples include: Simile (comparison using "like" or "as"), Metaphor (direct comparison), Personification (giving human qualities to non-human things), and Alliteration (repetition of initial consonant sounds). Understanding these enhances the appreciation of poetry and literature.'
  },
  {
    id: 'kseeb-science-10-1',
    standard: 10,
    subject: 'Science',
    topic: 'Chemical Reactions and Equations',
    title: 'Types of Chemical Reactions',
    content: 'As per the Karnataka State Board syllabus, chemical reactions are categorized into several types. Combination reactions involve two or more reactants combining to form a single product. Decomposition reactions are the opposite, where a single compound breaks down into two or more simpler substances. Displacement reactions occur when a more reactive element displaces a less reactive element from its compound. Double displacement reactions involve the exchange of ions between two compounds. Understanding these types is crucial for balancing chemical equations and predicting reaction outcomes.'
  },
  {
    id: 'kseeb-science-10-2',
    standard: 10,
    subject: 'Science',
    topic: 'Life Processes',
    title: 'Processes for Survival',
    content: 'Life processes are the basic functions performed by living organisms to maintain their life on earth. The key life processes include nutrition, respiration, transportation, and excretion. This chapter explores these processes in both plants and animals, including the human digestive, respiratory, and circulatory systems.'
  },
  {
    id: 'kseeb-social-10-1',
    standard: 10,
    subject: 'Social Science',
    topic: 'History - Advent of Europeans',
    title: 'Portuguese and Dutch in India',
    content: 'The arrival of Europeans marked a significant turning point in Indian history. The Portuguese were the first to arrive, seeking control over the lucrative spice trade. Vasco da Gama\'s arrival in Calicut in 1498 opened the sea route from Europe to India. They established trading posts in Goa, Daman, and Diu. Following them, the Dutch established their presence through the Dutch East India Company, focusing on trade in spices, silk, and cotton. They challenged the Portuguese control and established factories in places like Pulicat, Surat, and Chinsura. This section of the KSEEB history syllabus explores their impact on India\'s economy and politics.'
  },
  {
    id: 'kseeb-social-10-2',
    standard: 10,
    subject: 'Social Science',
    topic: 'Economics - Indian Economy',
    title: 'Sectors of the Indian Economy',
    content: 'The Indian economy is divided into three sectors: the Primary sector (agriculture and related activities), the Secondary sector (manufacturing and industry), and the Tertiary sector (services). This chapter examines the contribution of each sector to the country\'s GDP and employment, and discusses the challenges and growth potential of the Indian economy.'
  },
  {
    id: 'kseeb-kannada-10-1',
    standard: 10,
    subject: 'Kannada',
    topic: 'ಪದ್ಯ ಭಾಗ - ಯುದ್ಧ',
    title: 'ಪಂಪನ "ವಿಕ್ರಮಾರ್ಜುನ ವಿಜಯ"',
    content: 'ಕನ್ನಡ ಸಾಹಿತ್ಯದ ರತ್ನತ್ರಯರಲ್ಲಿ ಒಬ್ಬನಾದ ಆದಿಕವಿ ಪಂಪನು ರಚಿಸಿದ "ವಿಕ್ರಮಾರ್ಜುನ ವಿಜಯ" (ಪಂಪ ಭಾರತ) ಒಂದು ಮಹೋನ್ನತ ಕೃತಿ. "ಯುದ್ಧ" ಪದ್ಯ ಭಾಗವು ಮಹಾಭಾರತದ ಕುರುಕ್ಷೇತ್ರ ಯುದ್ಧದ ಸನ್ನಿವೇಶವನ್ನು ವಿವರಿಸುತ್ತದೆ. ಇದರಲ್ಲಿ ಪಂಪನು ಅರ್ಜುನನ ಶೌರ್ಯ, ಕರ್ಣನ ದಾನಗುಣ ಮತ್ತು ಯುದ್ಧದ ಭೀಕರತೆಯನ್ನು ಮನಮುಟ್ಟುವಂತೆ ಚಿತ್ರಿಸಿದ್ದಾನೆ. "ಮನುಷ್ಯ ಜಾತಿ ತಾನೊಂದೇ ವಲಂ" ಎಂಬ ಪಂಪನ ವಿಶ್ವಮಾನವ ಸಂದೇಶವು ಈ ಕೃತಿಯಲ್ಲಿ ಹಾಸುಹೊಕ್ಕಾಗಿದೆ. ಕರ್ನಾಟಕ ಪ್ರೌಢ ಶಿಕ್ಷಣ ಪರೀಕ್ಷಾ ಮಂಡಳಿಯ ಪಠ್ಯಕ್ರಮದಂತೆ, ಈ ಪದ್ಯಭಾಗದ ಅಧ್ಯಯನವು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಹಳೆಗನ್ನಡ ಕಾವ್ಯದ ಸೊಬಗು ಮತ್ತು ಮೌಲ್ಯಗಳನ್ನು ಪರಿಚಯಿಸುತ್ತದೆ.'
  }
];
