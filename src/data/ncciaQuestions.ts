export type NcciaQuestion = { id: string; question: string; options: string[]; answerIndex: number };

// 100 NCCIA practice MCQs supplied by the user.
export const ncciaQuestions: NcciaQuestion[] = [
  {
    "id": "nccia-001",
    "question": "Which of the following is the primary goal of information security?",
    "options": [
      "Increasing network speed",
      "Confidentiality, Integrity, Availability (CIA)",
      "Reducing hardware cost",
      "Improving user interface"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-002",
    "question": "Which protocol is used for secure web browsing?",
    "options": [
      "HTTP",
      "FTP",
      "HTTPS",
      "SMTP"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-003",
    "question": "What does \"Authentication\" ensure in information security?",
    "options": [
      "Data is encrypted",
      "User identity is verified",
      "Network is fast",
      "Data is backed up"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-004",
    "question": "Which of the following is a type of malware?",
    "options": [
      "Firewall",
      "Trojan Horse",
      "Router",
      "Switch"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-005",
    "question": "What is the full form of VPN?",
    "options": [
      "Virtual Private Network",
      "Very Personal Network",
      "Virtual Public Node",
      "Verified Private Node"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-006",
    "question": "Which layer of the OSI model handles routing?",
    "options": [
      "Data Link Layer",
      "Network Layer",
      "Transport Layer",
      "Session Layer"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-007",
    "question": "What is the default port number for HTTP?",
    "options": [
      "21",
      "25",
      "80",
      "443"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-008",
    "question": "Which of the following is a symmetric encryption algorithm?",
    "options": [
      "RSA",
      "AES",
      "ECC",
      "Diffie-Hellman"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-009",
    "question": "A firewall is used to:",
    "options": [
      "Increase bandwidth",
      "Filter network traffic",
      "Store data",
      "Compress files"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-010",
    "question": "Which of the following is NOT a network topology?",
    "options": [
      "Star",
      "Ring",
      "Bus",
      "Stack"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-011",
    "question": "What does DDoS stand for?",
    "options": [
      "Distributed Denial of Service",
      "Direct Data Output System",
      "Dynamic Data Online Storage",
      "Digital Denial of Signal"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-012",
    "question": "Which device connects multiple networks together?",
    "options": [
      "Hub",
      "Switch",
      "Router",
      "Repeater"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-013",
    "question": "What is the primary purpose of a digital signature?",
    "options": [
      "Encrypt data",
      "Verify authenticity and integrity",
      "Compress files",
      "Speed up network"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-014",
    "question": "Which of the following is a strong password practice?",
    "options": [
      "Using \"123456\"",
      "Using your name",
      "Using a mix of letters, numbers, and symbols",
      "Using the same password everywhere"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-015",
    "question": "What does IP stand for in networking?",
    "options": [
      "Internet Protocol",
      "Internal Process",
      "Information Path",
      "Integrated Port"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-016",
    "question": "Which attack involves intercepting communication between two parties?",
    "options": [
      "Phishing",
      "Man-in-the-Middle",
      "SQL Injection",
      "Brute Force"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-017",
    "question": "Which OSI layer is responsible for end-to-end delivery?",
    "options": [
      "Network Layer",
      "Transport Layer",
      "Data Link Layer",
      "Physical Layer"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-018",
    "question": "What is a \"zero-day\" vulnerability?",
    "options": [
      "A patched vulnerability",
      "An unknown vulnerability with no fix yet",
      "A hardware failure",
      "A network topology"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-019",
    "question": "Which protocol is used for sending emails?",
    "options": [
      "HTTP",
      "FTP",
      "SMTP",
      "SNMP"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-020",
    "question": "What does \"Phishing\" typically target?",
    "options": [
      "Network hardware",
      "User credentials via fake messages",
      "Database backups",
      "Router configuration"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-021",
    "question": "What is the probability of getting a head in a fair coin toss?",
    "options": [
      "0",
      "0.5",
      "1",
      "2"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-022",
    "question": "In how many ways can 3 items be arranged from 5 items?",
    "options": [
      "10",
      "20",
      "60",
      "120"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-023",
    "question": "Which of the following is a supervised learning algorithm?",
    "options": [
      "K-Means",
      "Linear Regression",
      "PCA",
      "DBSCAN"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-024",
    "question": "What does LLM stand for in AI?",
    "options": [
      "Large Language Model",
      "Linear Learning Machine",
      "Low-Level Memory",
      "Logical Layer Model"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-025",
    "question": "If a die is rolled, what is the probability of getting an even number?",
    "options": [
      "1/6",
      "1/3",
      "1/2",
      "2/3"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-026",
    "question": "What is the value of 5! (5 factorial)?",
    "options": [
      "25",
      "60",
      "120",
      "720"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-027",
    "question": "Which of the following is NOT a type of AI?",
    "options": [
      "Narrow AI",
      "General AI",
      "Super AI",
      "Linear AI"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-028",
    "question": "In how many ways can 2 items be chosen from 4 items?",
    "options": [
      "4",
      "6",
      "8",
      "12"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-029",
    "question": "What does \"training\" mean in machine learning?",
    "options": [
      "Testing the model",
      "Feeding data to learn patterns",
      "Deleting data",
      "Encrypting data"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-030",
    "question": "What is the probability of getting a sum of 7 with two dice?",
    "options": [
      "1/6",
      "1/12",
      "5/36",
      "1/9"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-031",
    "question": "Which of the following is a type of neural network?",
    "options": [
      "CNN",
      "SQL",
      "HTML",
      "FTP"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-032",
    "question": "Permutation of n objects taken r at a time is given by:",
    "options": [
      "n! / r!",
      "n! / (n-r)!",
      "r! / n!",
      "n × r"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-033",
    "question": "What is the output of a classification model?",
    "options": [
      "Continuous value",
      "A class label",
      "A matrix",
      "A file"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-034",
    "question": "Which of the following is an example of unsupervised learning?",
    "options": [
      "Linear Regression",
      "Logistic Regression",
      "Clustering",
      "Decision Tree"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-035",
    "question": "What is the probability of getting at least one head in two coin tosses?",
    "options": [
      "1/4",
      "1/2",
      "3/4",
      "1"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-036",
    "question": "What does DBMS stand for?",
    "options": [
      "Database Management System",
      "Data Backup Management System",
      "Digital Base Management System",
      "Data Block Management System"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-037",
    "question": "Which of the following is a primary key?",
    "options": [
      "A key that uniquely identifies a record",
      "A key that can have duplicate values",
      "A key that is always numeric",
      "A key used for encryption"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-038",
    "question": "In an ER model, what does \"entity\" represent?",
    "options": [
      "A relationship",
      "An object or thing",
      "An attribute",
      "A constraint"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-039",
    "question": "Which of the following is a type of database relationship?",
    "options": [
      "One-to-One",
      "One-to-Many",
      "Many-to-Many",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-040",
    "question": "What is a foreign key?",
    "options": [
      "A key that references the primary key of another table",
      "A key that is always unique",
      "A key used for sorting",
      "A key that stores passwords"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-041",
    "question": "Which SQL command is used to retrieve data?",
    "options": [
      "INSERT",
      "UPDATE",
      "SELECT",
      "DELETE"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-042",
    "question": "What is normalization in databases?",
    "options": [
      "Adding redundancy",
      "Organizing data to reduce redundancy",
      "Encrypting data",
      "Deleting tables"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-043",
    "question": "Which of the following is a type of key?",
    "options": [
      "Primary Key",
      "Candidate Key",
      "Composite Key",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-044",
    "question": "In an ER diagram, a diamond shape represents:",
    "options": [
      "Entity",
      "Attribute",
      "Relationship",
      "Primary Key"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-045",
    "question": "What is a composite key?",
    "options": [
      "A key made of multiple attributes",
      "A key with a single attribute",
      "A key that is always numeric",
      "A key used for encryption"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-046",
    "question": "Which of the following is a database architecture type?",
    "options": [
      "Single-Tier",
      "Two-Tier",
      "Three-Tier",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-047",
    "question": "What does \"cardinality\" mean in a database relationship?",
    "options": [
      "The number of attributes",
      "The number of relationships between entities",
      "The number of tables",
      "The number of records"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-048",
    "question": "Which of the following is NOT a type of database model?",
    "options": [
      "Relational",
      "Hierarchical",
      "Network",
      "Linear"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-049",
    "question": "What is the purpose of an ER model?",
    "options": [
      "To design the database structure",
      "To encrypt data",
      "To back up data",
      "To sort data"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-050",
    "question": "Which key is used to uniquely identify a record but can have NULL values?",
    "options": [
      "Primary Key",
      "Unique Key",
      "Foreign Key",
      "Composite Key"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-051",
    "question": "In a many-to-many relationship, what is typically required?",
    "options": [
      "A foreign key",
      "A junction table",
      "A primary key",
      "A composite key"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-052",
    "question": "What is a weak entity?",
    "options": [
      "An entity that depends on another entity",
      "An entity with no attributes",
      "An entity with no primary key",
      "An entity with no relationships"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-053",
    "question": "Which of the following is an example of a database relationship?",
    "options": [
      "Student-Course",
      "Teacher-Class",
      "Customer-Order",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-054",
    "question": "What is the purpose of a primary key?",
    "options": [
      "To uniquely identify each record",
      "To encrypt data",
      "To sort data",
      "To back up data"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-055",
    "question": "Which of the following is a type of database relationship constraint?",
    "options": [
      "Primary Key",
      "Foreign Key",
      "Unique Key",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-056",
    "question": "What is a physical topology?",
    "options": [
      "Logical arrangement of network devices",
      "Physical arrangement of network devices",
      "Software configuration",
      "Encryption method"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-057",
    "question": "Which of the following is a type of physical topology?",
    "options": [
      "Star",
      "Ring",
      "Bus",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-058",
    "question": "What is switching in telecommunications?",
    "options": [
      "Routing data between devices",
      "Encrypting data",
      "Compressing data",
      "Storing data"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-059",
    "question": "Which of the following is a type of switching?",
    "options": [
      "Circuit Switching",
      "Packet Switching",
      "Message Switching",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-060",
    "question": "What is an analog signal?",
    "options": [
      "A continuous signal",
      "A discrete signal",
      "A digital signal",
      "A binary signal"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-061",
    "question": "What is a digital signal?",
    "options": [
      "A continuous signal",
      "A discrete signal",
      "An analog signal",
      "A radio signal"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-062",
    "question": "Which of the following is a transmission medium?",
    "options": [
      "Copper cable",
      "Fiber optic",
      "Wireless",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-063",
    "question": "What does \"transmission of digital signals\" involve?",
    "options": [
      "Converting analog to digital",
      "Sending digital data over a medium",
      "Encrypting data",
      "Compressing data"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-064",
    "question": "Which of the following is a type of network topology?",
    "options": [
      "Mesh",
      "Star",
      "Ring",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-065",
    "question": "What is the purpose of a switch in a network?",
    "options": [
      "To connect devices and forward data",
      "To encrypt data",
      "To compress data",
      "To store data"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-066",
    "question": "What does SDLC stand for?",
    "options": [
      "Software Development Life Cycle",
      "System Data Life Cycle",
      "Software Data Logic Cycle",
      "System Development Logic Cycle"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-067",
    "question": "Which of the following is a phase of SDLC?",
    "options": [
      "Requirements Gathering",
      "Design",
      "Testing",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-068",
    "question": "What is requirements engineering?",
    "options": [
      "Designing the software",
      "Gathering and analyzing requirements",
      "Testing the software",
      "Maintaining the software"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-069",
    "question": "Which of the following is a process model?",
    "options": [
      "Waterfall",
      "Agile",
      "Spiral",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-070",
    "question": "What is software design?",
    "options": [
      "Writing code",
      "Planning the software structure",
      "Testing the software",
      "Maintaining the software"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-071",
    "question": "What is software testing?",
    "options": [
      "Writing code",
      "Verifying and validating the software",
      "Designing the software",
      "Deploying the software"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-072",
    "question": "What is quality assurance in software engineering?",
    "options": [
      "Ensuring the software meets quality standards",
      "Writing code",
      "Designing the software",
      "Deploying the software"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-073",
    "question": "What is project management in software engineering?",
    "options": [
      "Managing software projects",
      "Writing code",
      "Testing the software",
      "Designing the software"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-074",
    "question": "What is software maintenance?",
    "options": [
      "Updating and fixing the software after deployment",
      "Writing code",
      "Designing the software",
      "Testing the software"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-075",
    "question": "Which of the following is a type of software testing?",
    "options": [
      "Unit Testing",
      "Integration Testing",
      "System Testing",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-076",
    "question": "Which of the following is a step in analytical reasoning?",
    "options": [
      "Identifying the problem",
      "Analyzing the options",
      "Drawing a conclusion",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-077",
    "question": "What is the capital of Pakistan?",
    "options": [
      "Karachi",
      "Lahore",
      "Islamabad",
      "Peshawar"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-078",
    "question": "Which planet is known as the Red Planet?",
    "options": [
      "Earth",
      "Mars",
      "Jupiter",
      "Venus"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-079",
    "question": "Who is the founder of Pakistan?",
    "options": [
      "Allama Iqbal",
      "Quaid-e-Azam Muhammad Ali Jinnah",
      "Liaquat Ali Khan",
      "Sir Syed Ahmad Khan"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-080",
    "question": "What is the chemical symbol for water?",
    "options": [
      "H2O",
      "CO2",
      "O2",
      "NaCl"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-081",
    "question": "Which is the largest ocean in the world?",
    "options": [
      "Atlantic Ocean",
      "Indian Ocean",
      "Pacific Ocean",
      "Arctic Ocean"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-082",
    "question": "What is the currency of Pakistan?",
    "options": [
      "Rupee",
      "Dollar",
      "Taka",
      "Riyal"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-083",
    "question": "Which is the smallest prime number?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-084",
    "question": "Which country is known as the Land of the Rising Sun?",
    "options": [
      "China",
      "Japan",
      "South Korea",
      "Thailand"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-085",
    "question": "What is the boiling point of water at sea level?",
    "options": [
      "90°C",
      "100°C",
      "110°C",
      "120°C"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-086",
    "question": "Which is the largest continent?",
    "options": [
      "Africa",
      "Asia",
      "Europe",
      "North America"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-087",
    "question": "Who wrote the national anthem of Pakistan?",
    "options": [
      "Allama Iqbal",
      "Hafeez Jalandhari",
      "Faiz Ahmed Faiz",
      "Ahmad Faraz"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-088",
    "question": "What is the speed of light?",
    "options": [
      "3 × 10^8 m/s",
      "3 × 10^6 m/s",
      "3 × 10^10 m/s",
      "3 × 10^5 m/s"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-089",
    "question": "Which gas is most abundant in Earth's atmosphere?",
    "options": [
      "Oxygen",
      "Nitrogen",
      "Carbon Dioxide",
      "Hydrogen"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-090",
    "question": "Which is the longest river in the world?",
    "options": [
      "Amazon",
      "Nile",
      "Indus",
      "Yangtze"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-091",
    "question": "Choose the synonym of \"Abundant\":",
    "options": [
      "Scarce",
      "Plentiful",
      "Rare",
      "Limited"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-092",
    "question": "Choose the correct idiom meaning \"to give up\":",
    "options": [
      "Give in",
      "Give up",
      "Give away",
      "Give back"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-093",
    "question": "Complete the sentence: \"She ___ to school every day.\"",
    "options": [
      "go",
      "goes",
      "going",
      "gone"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-094",
    "question": "Choose the pair of words with a similar relationship: \"Doctor : Hospital\"",
    "options": [
      "Teacher : School",
      "Farmer : Field",
      "Pilot : Airplane",
      "Chef : Kitchen"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-095",
    "question": "Choose the correct sentence:",
    "options": [
      "He don't like tea.",
      "He doesn't like tea.",
      "He not like tea.",
      "He no like tea."
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-096",
    "question": "If a train travels 60 km in 1 hour, how far will it travel in 3 hours?",
    "options": [
      "120 km",
      "180 km",
      "240 km",
      "300 km"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-097",
    "question": "What is the probability of getting a head in a fair coin toss?",
    "options": [
      "0",
      "0.5",
      "1",
      "2"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-098",
    "question": "What is the mean of 2, 4, 6, 8, 10?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-099",
    "question": "If a number is increased by 20% and then decreased by 20%, the net change is:",
    "options": [
      "0%",
      "4% decrease",
      "4% increase",
      "2% decrease"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-100",
    "question": "What is the median of 1, 3, 5, 7, 9?",
    "options": [
      "3",
      "5",
      "7",
      "9"
    ],
    "answerIndex": 1
  }
];
