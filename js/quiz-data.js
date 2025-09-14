const quizData = {
    mathematics: [
        {
            question: "What is the value of π (pi) to two decimal places?",
            options: ["3.14", "3.16", "3.12", "3.18"],
            answer: 0,
            explanation: "The value of π (pi) is approximately 3.14159, which rounds to 3.14 to two decimal places."
        },
        {
            question: "What is the square root of 144?",
            options: ["10", "11", "12", "13"],
            answer: 2,
            explanation: "12 × 12 = 144, so the square root of 144 is 12."
        },
        {
            question: "What is the next number in the sequence: 2, 3, 5, 7, 11, 13, ...?",
            options: ["15", "17", "19", "21"],
            answer: 1,
            explanation: "This is the sequence of prime numbers, and the next prime number after 13 is 17."
        },
        {
            question: "What is the area of a rectangle with length 8 units and width 5 units?",
            options: ["13 square units", "26 square units", "35 square units", "40 square units"],
            answer: 3,
            explanation: "The area of a rectangle is calculated by multiplying its length by its width: 8 × 5 = 40 square units."
        },
        {
            question: "What is the sum of the angles in a triangle?",
            options: ["90 degrees", "180 degrees", "270 degrees", "360 degrees"],
            answer: 1,
            explanation: "The sum of the three interior angles of any triangle always equals 180 degrees."
        }
    ],
    literature: [
        {
            question: "Who wrote 'Romeo and Juliet'?",
            options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
            answer: 1,
            explanation: "'Romeo and Juliet' is a tragedy written by William Shakespeare early in his career about two young star-crossed lovers."
        },
        {
            question: "What literary device is used in 'The road was a ribbon of moonlight'?",
            options: ["Simile", "Metaphor", "Personification", "Alliteration"],
            answer: 1,
            explanation: "This is a metaphor, which directly compares two unlike things without using 'like' or 'as'."
        },
        {
            question: "Which of these is NOT a work by Jane Austen?",
            options: ["Pride and Prejudice", "Emma", "Wuthering Heights", "Sense and Sensibility"],
            answer: 2,
            explanation: "'Wuthering Heights' was written by Emily Brontë, not Jane Austen."
        },
        {
            question: "What is the name of the protagonist in 'The Catcher in the Rye'?",
            options: ["Holden Caulfield", "Jay Gatsby", "Atticus Finch", "Huckleberry Finn"],
            answer: 0,
            explanation: "Holden Caulfield is the protagonist and narrator of J.D. Salinger's 1951 novel 'The Catcher in the Rye'."
        },
        {
            question: "Which literary movement emphasized emotion and individualism?",
            options: ["Realism", "Naturalism", "Romanticism", "Modernism"],
            answer: 2,
            explanation: "Romanticism was an artistic, literary, musical, and intellectual movement that originated in Europe toward the end of the 18th century, emphasizing emotion and individualism."
        }
    ],
    physics: [
        {
            question: "What is the SI unit of force?",
            options: ["Joule", "Watt", "Newton", "Pascal"],
            answer: 2,
            explanation: "The newton (symbol: N) is the International System of Units (SI) derived unit of force."
        },
        {
            question: "Which law states that 'for every action, there is an equal and opposite reaction'?",
            options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Universal Gravitation"],
            answer: 2,
            explanation: "Newton's Third Law of Motion states that when one body exerts a force on a second body, the second body simultaneously exerts a force equal in magnitude and opposite in direction on the first body."
        },
        {
            question: "What is the speed of sound in dry air at 20°C (68°F)?",
            options: ["331 m/s", "343 m/s", "300,000 km/s", "299,792,458 m/s"],
            answer: 1,
            explanation: "The speed of sound in dry air at 20°C (68°F) is approximately 343 meters per second (1,125 ft/s; 1,235 km/h; 767 mph; 667 kn)."
        },
        {
            question: "What type of energy is stored in a compressed spring?",
            options: ["Kinetic energy", "Thermal energy", "Potential energy", "Chemical energy"],
            answer: 2,
            explanation: "A compressed spring stores elastic potential energy, which is the potential energy stored as a result of deformation of an elastic object."
        },
        {
            question: "What is the acceleration due to gravity on Earth's surface?",
            options: ["9.0 m/s²", "9.8 m/s²", "10 m/s²", "9.81 m/s²"],
            answer: 3,
            explanation: "The standard acceleration due to gravity (or standard acceleration of free fall), usually denoted by ɡ₀ or ɡₙ, is the nominal gravitational acceleration of an object in a vacuum near the surface of the Earth, approximately 9.81 m/s²."
        }
    ],
    science: [
        {
            question: "What is the chemical symbol for water?",
            options: ["H2O", "CO2", "NaCl", "O2"],
            answer: 0,
            explanation: "The chemical symbol for water is H₂O, which means each water molecule contains two hydrogen atoms and one oxygen atom."
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            answer: 1,
            explanation: "Mars is often called the Red Planet because iron minerals in the Martian soil oxidize, or rust, causing the soil and atmosphere to look red."
        },
        {
            question: "What is the powerhouse of the cell?",
            options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi Apparatus"],
            answer: 1,
            explanation: "Mitochondria are known as the powerhouse of the cell because they generate most of the cell's supply of adenosine triphosphate (ATP), used as a source of chemical energy."
        },
        {
            question: "What is the largest organ in the human body?",
            options: ["Liver", "Brain", "Skin", "Lungs"],
            answer: 2,
            explanation: "The skin is the largest organ in the human body, with an average surface area of about 20 square feet in adults."
        },
        {
            question: "What is the hardest natural substance on Earth?",
            options: ["Gold", "Iron", "Diamond", "Platinum"],
            answer: 2,
            explanation: "Diamond is the hardest known natural material on the Mohs scale of mineral hardness, scoring a perfect 10."
        },
        {
            question: "What is the chemical symbol for gold?",
            options: ["Go", "Au", "Ag", "Gl"],
            answer: 1,
            explanation: "The chemical symbol for gold is Au, from the Latin word 'aurum' meaning 'shining dawn' or 'glow of sunrise'."
        },
        {
            question: "Which gas do plants absorb from the atmosphere?",
            options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
            answer: 2,
            explanation: "Plants absorb carbon dioxide (CO₂) from the atmosphere during photosynthesis, using it to produce glucose and release oxygen."
        },
        {
            question: "What is the speed of light in a vacuum?",
            options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"],
            answer: 0,
            explanation: "The speed of light in a vacuum is approximately 299,792 kilometers per second, often rounded to 300,000 km/s for simplicity."
        }
    ],
    history: [
        {
            question: "In which year did World War II end?",
            options: ["1943", "1945", "1947", "1950"],
            answer: 1,
            explanation: "World War II ended in 1945, with the surrender of Germany in May and Japan in September of that year."
        },
        {
            question: "Who was the first President of the United States?",
            options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
            answer: 2,
            explanation: "George Washington was the first President of the United States, serving from 1789 to 1797."
        },
        {
            question: "Which ancient civilization built the pyramids of Giza?",
            options: ["Ancient Greeks", "Ancient Egyptians", "Ancient Romans", "Ancient Chinese"],
            answer: 1,
            explanation: "The ancient Egyptians built the pyramids of Giza as tombs for pharaohs during the Old and Middle Kingdom periods."
        },
        {
            question: "Who painted the Mona Lisa?",
            options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
            answer: 2,
            explanation: "Leonardo da Vinci painted the Mona Lisa between 1503 and 1506, during the Italian Renaissance."
        },
        {
            question: "When was the Declaration of Independence signed?",
            options: ["July 4, 1776", "July 4, 1775", "July 4, 1777", "July 4, 1778"],
            answer: 0,
            explanation: "The Declaration of Independence was adopted by the Second Continental Congress on July 4, 1776."
        },
        {
            question: "Which war was fought between the North and South regions of the United States?",
            options: ["War of 1812", "American Revolution", "Civil War", "World War I"],
            answer: 2,
            explanation: "The American Civil War (1861-1865) was fought between the Northern states (Union) and Southern states (Confederacy) primarily over the issues of slavery and states' rights."
        },
        {
            question: "Who was the first woman to win a Nobel Prize?",
            options: ["Marie Curie", "Mother Teresa", "Rosalind Franklin", "Jane Addams"],
            answer: 0,
            explanation: "Marie Curie was the first woman to win a Nobel Prize (in Physics, 1903) and remains the only person to win Nobel Prizes in two different scientific fields (Physics and Chemistry)."
        },
        {
            question: "Which ancient wonder of the world was located in Alexandria, Egypt?",
            options: ["Hanging Gardens", "Colossus of Rhodes", "Lighthouse of Alexandria", "Temple of Artemis"],
            answer: 2,
            explanation: "The Lighthouse of Alexandria, also known as the Pharos of Alexandria, was one of the Seven Wonders of the Ancient World and guided sailors into the city's harbor for centuries."
        }
    ],
    geography: [
        {
            question: "What is the longest river in the world?",
            options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
            answer: 1,
            explanation: "The Nile River is generally considered the longest river in the world, stretching about 6,650 km (4,130 miles) in length."
        },
        {
            question: "Which country has the largest population in the world?",
            options: ["India", "United States", "China", "Indonesia"],
            answer: 2,
            explanation: "As of recent data, China has the largest population in the world, though India is projected to surpass it in the near future."
        },
        {
            question: "What is the capital of Canada?",
            options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
            answer: 2,
            explanation: "Ottawa is the capital city of Canada, while Toronto is the largest city in the country."
        },
        {
            question: "Which is the largest ocean on Earth?",
            options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
            answer: 3,
            explanation: "The Pacific Ocean is the largest and deepest of Earth's oceanic divisions, covering about 30% of the Earth's surface."
        },
        {
            question: "What is the highest mountain in Africa?",
            options: ["Mount Kenya", "Mount Kilimanjaro", "Mount Stanley", "Mount Meru"],
            answer: 1,
            explanation: "Mount Kilimanjaro in Tanzania is the highest mountain in Africa, with its highest peak, Uhuru Peak, rising to 5,895 meters (19,341 feet) above sea level."
        },
        {
            question: "Which country is both an island and a continent?",
            options: ["Greenland", "Australia", "Madagascar", "Iceland"],
            answer: 1,
            explanation: "Australia is both a country and a continent, making it the world's smallest continent but sixth-largest country by total area."
        },
        {
            question: "What is the largest desert in the world?",
            options: ["Sahara", "Arabian", "Gobi", "Antarctic"],
            answer: 3,
            explanation: "The Antarctic Desert is the largest desert in the world, covering about 14.2 million square kilometers (5.5 million square miles). Although it's covered in ice, it's considered a desert due to its low precipitation."
        },
        {
            question: "Which of these countries is landlocked?",
            options: ["Brazil", "Thailand", "Switzerland", "Philippines"],
            answer: 2,
            explanation: "Switzerland is a landlocked country in Central Europe, bordered by Germany, France, Italy, Austria, and Liechtenstein."
        }
    ],
    technology: [
        {
            question: "What does 'HTML' stand for?",
            options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink and Text Markup Language", "Home Tool Markup Language"],
            answer: 0,
            explanation: "HTML stands for Hyper Text Markup Language, which is the standard markup language for documents designed to be displayed in a web browser."
        },
        {
            question: "Which company developed the Python programming language?",
            options: ["Microsoft", "Google", "Python Software Foundation", "Guido van Rossum"],
            answer: 3,
            explanation: "Python was created by Guido van Rossum and first released in 1991. While the Python Software Foundation now manages it, van Rossum was the original creator."
        },
        {
            question: "What is the most popular operating system for web servers?",
            options: ["Windows Server", "Linux", "macOS Server", "Unix"],
            answer: 1,
            explanation: "Linux is the most popular operating system for web servers, powering a significant majority of web servers on the internet due to its stability, security, and open-source nature."
        },
        {
            question: "What does 'URL' stand for?",
            options: ["Universal Resource Locator", "Uniform Resource Locator", "Universal Reference Link", "Uniform Reference Locator"],
            answer: 1,
            explanation: "URL stands for Uniform Resource Locator, which is a reference to a web resource that specifies its location on a computer network and a mechanism for retrieving it."
        },
        {
            question: "Which of these is not a programming language?",
            options: ["HTML", "Python", "Java", "C++"],
            answer: 0,
            explanation: "HTML (HyperText Markup Language) is a markup language used for creating web pages, but it's not a programming language as it doesn't have programming logic capabilities like loops or conditionals."
        },
        {
            question: "What does 'CPU' stand for?",
            options: ["Central Processing Unit", "Computer Processing Unit", "Central Process Unit", "Computer Process Unit"],
            answer: 0,
            explanation: "CPU stands for Central Processing Unit, which is the primary component of a computer that performs most processing tasks."
        },
        {
            question: "Which company created the first computer mouse?",
            options: ["Microsoft", "Apple", "Xerox PARC", "IBM"],
            answer: 2,
            explanation: "The first computer mouse was created by Douglas Engelbart and his team at Stanford Research Institute (SRI) in the 1960s, and later developed further at Xerox PARC."
        },
        {
            question: "What was the first version of Windows released?",
            options: ["Windows 1.0", "Windows 3.1", "Windows 95", "Windows NT"],
            answer: 0,
            explanation: "Windows 1.0 was released on November 20, 1985, as the first version of the Windows operating system."
        }
    ],
    movies: [
        {
            question: "Which movie won the first Academy Award for Best Picture?",
            options: ["Wings", "The Jazz Singer", "Sunrise", "The Racket"],
            answer: 0,
            explanation: "Wings won the first Academy Award for Best Picture (then called 'Outstanding Picture') at the 1st Academy Awards ceremony in 1929."
        },
        {
            question: "Who directed the movie 'Inception'?",
            options: ["Steven Spielberg", "Christopher Nolan", "Quentin Tarantino", "James Cameron"],
            answer: 1,
            explanation: "Christopher Nolan directed 'Inception' (2010), a science fiction action film starring Leonardo DiCaprio."
        },
        {
            question: "Which actor played the role of Tony Stark in the Marvel Cinematic Universe?",
            options: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"],
            answer: 1,
            explanation: "Robert Downey Jr. portrayed Tony Stark/Iron Man in the Marvel Cinematic Universe, starting with 'Iron Man' in 2008."
        },
        {
            question: "What was the first feature-length animated film ever released?",
            options: ["Snow White and the Seven Dwarfs", "Steamboat Willie", "Fantasia", "Bambi"],
            answer: 0,
            explanation: "Snow White and the Seven Dwarfs (1937) by Walt Disney was the first full-length cel-animated feature in motion picture history."
        },
        {
            question: "Which movie features the famous line 'Here's looking at you, kid'?",
            options: ["Gone with the Wind", "Casablanca", "The Godfather", "Citizen Kane"],
            answer: 1,
            explanation: "The line 'Here's looking at you, kid' was spoken by Humphrey Bogart's character Rick Blaine in the 1942 film 'Casablanca'."
        }
    ],
    sports: [
        {
            question: "Which country has won the most FIFA World Cup titles?",
            options: ["Germany", "Italy", "Brazil", "Argentina"],
            answer: 2,
            explanation: "Brazil has won the FIFA World Cup a record 5 times (1958, 1962, 1970, 1994, 2002)."
        },
        {
            question: "In tennis, what is a zero score called?",
            options: ["Nil", "Zero", "Love", "Nada"],
            answer: 2,
            explanation: "In tennis, a score of zero is called 'love'. The origin is uncertain, but it may come from the French word 'l'œuf' (the egg), which resembles a zero."
        },
        {
            question: "Which NBA player has won the most MVP awards?",
            options: ["Michael Jordan", "LeBron James", "Kareem Abdul-Jabbar", "Bill Russell"],
            answer: 2,
            explanation: "Kareem Abdul-Jabbar has won the most NBA MVP awards with 6, followed by Michael Jordan and Bill Russell with 5 each."
        },
        {
            question: "In which sport would you perform a 'slam dunk'?",
            options: ["Basketball", "Volleyball", "Tennis", "Soccer"],
            answer: 0,
            explanation: "A slam dunk is a type of basketball shot performed when a player jumps in the air, controls the ball above the horizontal plane of the rim, and scores by putting the ball directly through the basket."
        },
        {
            question: "How many players are there in a standard baseball team on the field?",
            options: ["9", "10", "11", "12"],
            answer: 0,
            explanation: "A standard baseball team has 9 players on the field at a time: pitcher, catcher, first baseman, second baseman, shortstop, third baseman, and three outfielders (left, center, and right)."
        },
    ],
    generalKnowledge: [
        {
            question: "What is the capital of Australia?",
            options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
            answer: 2,
            explanation: "Canberra is the capital city of Australia, chosen as a compromise between rivals Sydney and Melbourne, Australia's two largest cities."
        },
        {
            question: "Which planet is known as the 'Morning Star'?",
            options: ["Mars", "Venus", "Jupiter", "Mercury"],
            answer: 1,
            explanation: "Venus is often called the 'Morning Star' when it appears in the east before sunrise, and the 'Evening Star' when it appears in the west after sunset."
        },
        {
            question: "What is the largest mammal in the world?",
            options: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
            answer: 1,
            explanation: "The Blue Whale is the largest animal known to have ever existed, reaching lengths of up to 100 feet (30 meters) and weights of up to 200 tons."
        },
        {
            question: "Who painted the ceiling of the Sistine Chapel?",
            options: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Donatello"],
            answer: 1,
            explanation: "Michelangelo painted the ceiling of the Sistine Chapel between 1508 and 1512, creating one of the most famous artworks of the High Renaissance."
        },
        {
            question: "What is the chemical symbol for gold?",
            options: ["Go", "Gd", "Au", "Ag"],
            answer: 2,
            explanation: "The chemical symbol for gold is Au, from the Latin word 'aurum' meaning 'shining dawn' or 'glow of sunrise'."
        },
        {
            question: "How many continents are there on Earth?",
            options: ["5", "6", "7", "8"],
            answer: 2,
            explanation: "There are seven continents: Africa, Antarctica, Asia, Europe, North America, Australia, and South America. The exact number can vary based on geographical models."
        },
        {
            question: "Which element has the atomic number 1?",
            options: ["Helium", "Hydrogen", "Oxygen", "Carbon"],
            answer: 1,
            explanation: "Hydrogen has the atomic number 1, making it the first element on the periodic table and the lightest and most abundant chemical substance in the universe."
        },
        {
            question: "What is the largest species of shark?",
            options: ["Great White Shark", "Whale Shark", "Tiger Shark", "Basking Shark"],
            answer: 1,
            explanation: "The Whale Shark is the largest known fish species, reaching lengths of up to 18 meters (60 feet) or more, though they are gentle filter-feeders that pose no threat to humans."
        }
    ]
};

// Add more questions to each category
const additionalQuestions = {
    science: [
        {
            question: "What is the speed of light in a vacuum?",
            options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"],
            answer: 0,
            explanation: "The speed of light in a vacuum is approximately 299,792 kilometers per second, often rounded to 300,000 km/s for simplicity."
        },
        {
            question: "Which element has the chemical symbol 'Au'?",
            options: ["Silver", "Gold", "Aluminum", "Argon"],
            answer: 1,
            explanation: "The chemical symbol 'Au' comes from the Latin word 'aurum', which means gold."
        }
    ],
    history: [
        {
            question: "Who painted the Mona Lisa?",
            options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
            answer: 2,
            explanation: "The Mona Lisa was painted by Leonardo da Vinci during the Italian Renaissance, between 1503 and 1506."
        },
        {
            question: "In which year did the Berlin Wall fall?",
            options: ["1987", "1989", "1991", "1985"],
            answer: 1,
            explanation: "The Berlin Wall fell on November 9, 1989, marking a significant event in the end of the Cold War."
        }
    ],
    geography: [
        {
            question: "Which is the largest ocean on Earth?",
            options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
            answer: 3,
            explanation: "The Pacific Ocean is the largest and deepest of Earth's oceanic divisions, covering about 30% of the Earth's surface."
        },
        {
            question: "Which country is both an island and a continent?",
            options: ["Greenland", "Australia", "Madagascar", "Iceland"],
            answer: 1,
            explanation: "Australia is both a country and a continent, making it the world's smallest continent but sixth-largest country by total area."
        }
    ],
    technology: [
        {
            question: "What does 'URL' stand for?",
            options: ["Universal Resource Locator", "Uniform Resource Locator", "Universal Reference Link", "Uniform Reference Locator"],
            answer: 1,
            explanation: "URL stands for Uniform Resource Locator, which is the address of a specific webpage or file on the internet."
        },
        {
            question: "Which of these is not a programming language?",
            options: ["Java", "Python", "HTML", "C++"],
            answer: 2,
            explanation: "HTML is a markup language used for creating web pages, but it's not a programming language as it doesn't have programming logic capabilities."
        }
    ]
};

// Add additional questions to the main quiz data
Object.keys(additionalQuestions).forEach(category => {
    quizData[category] = [...quizData[category], ...additionalQuestions[category]];
});
