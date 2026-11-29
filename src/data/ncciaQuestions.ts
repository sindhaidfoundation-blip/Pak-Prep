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
    "id": "nccia-47",
    "question": "In an ER model, what does cardinality specify?",
    "options": [
      "The number of attributes",
      "The number of entity instances that can participate in a relationship",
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
    "id": "nccia-50",
    "question": "Which constraint prevents duplicate values in a column, with NULL handling depending on the DBMS?",
    "options": [
      "Primary Key",
      "Unique constraint",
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
    "id": "nccia-55",
    "question": "Which of the following is a type of database key?",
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
    "id": "nccia-58",
    "question": "What is switching in telecommunications?",
    "options": [
      "Selecting a path to connect communicating devices",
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
    "id": "nccia-94",
    "question": "Which pair shows a profession followed by its typical workplace?",
    "options": [
      "Teacher : School",
      "Farmer : Crop",
      "Pilot : Airplane",
      "Chef : Recipe"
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
  },
  {
    "id": "nccia-101",
    "question": "How many layers are there in the OSI model?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-102",
    "question": "Which device operates at the Data Link Layer?",
    "options": [
      "Router",
      "Switch",
      "Hub",
      "Repeater"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-103",
    "question": "What does DNS stand for?",
    "options": [
      "Domain Name System",
      "Data Network Service",
      "Digital Node System",
      "Domain Node Server"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-104",
    "question": "Which of these is an asymmetric encryption algorithm?",
    "options": [
      "AES",
      "DES",
      "RSA",
      "Blowfish"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-105",
    "question": "What is the port number for HTTPS?",
    "options": [
      "80",
      "443",
      "21",
      "25"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-106",
    "question": "Which attack tricks users into revealing passwords via fake websites?",
    "options": [
      "DDoS",
      "Phishing",
      "SQL Injection",
      "Sniffing"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-107",
    "question": "What does LAN stand for?",
    "options": [
      "Local Area Network",
      "Long Area Network",
      "Large Access Node",
      "Linked Area Network"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-108",
    "question": "Which protocol translates IP addresses to MAC addresses?",
    "options": [
      "ARP",
      "DNS",
      "DHCP",
      "FTP"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-109",
    "question": "What is the main purpose of antivirus software?",
    "options": [
      "Speed up the network",
      "Detect and remove malware",
      "Compress files",
      "Encrypt data"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-110",
    "question": "Which topology connects every device to every other device?",
    "options": [
      "Star",
      "Bus",
      "Mesh",
      "Ring"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-111",
    "question": "What does TCP stand for?",
    "options": [
      "Transmission Control Protocol",
      "Transfer Control Process",
      "Total Communication Protocol",
      "Transmission Code Protocol"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-112",
    "question": "Which of these is a valid IPv4 address?",
    "options": [
      "192.168.1.1",
      "300.1.1.1",
      "192.168.1",
      "192.168.1.1.1"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-113",
    "question": "What is a subnet mask used for?",
    "options": [
      "Encrypting data",
      "Dividing an IP network into subnets",
      "Compressing data",
      "Routing emails"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-114",
    "question": "Which of the following is a wireless security protocol?",
    "options": [
      "WPA2",
      "HTTP",
      "FTP",
      "SMTP"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-115",
    "question": "What does a hub do?",
    "options": [
      "Routes data between networks",
      "Broadcasts data to all connected devices",
      "Encrypts data",
      "Filters spam"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-116",
    "question": "Which attack floods a server with traffic?",
    "options": [
      "Phishing",
      "DDoS",
      "Spoofing",
      "Keylogging"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-117",
    "question": "What is the function of DHCP?",
    "options": [
      "Assign IP addresses automatically",
      "Encrypt data",
      "Route packets",
      "Filter traffic"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-118",
    "question": "Which of the following is a secure file transfer protocol?",
    "options": [
      "FTP",
      "SFTP",
      "HTTP",
      "Telnet"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-119",
    "question": "What does MAC stand for in networking?",
    "options": [
      "Media Access Control",
      "Machine Access Code",
      "Multiple Access Channel",
      "Media Access Code"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-120",
    "question": "Which OSI layer is closest to the user?",
    "options": [
      "Application Layer",
      "Physical Layer",
      "Network Layer",
      "Transport Layer"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-121",
    "question": "What is 4! (4 factorial)?",
    "options": [
      "12",
      "24",
      "16",
      "8"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-122",
    "question": "In how many ways can 3 items be chosen from 6 items?",
    "options": [
      "15",
      "18",
      "20",
      "24"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-123",
    "question": "Which of these is a regression algorithm?",
    "options": [
      "K-Means",
      "Linear Regression",
      "PCA",
      "Apriori"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-124",
    "question": "What is the probability of getting a tail in a fair coin toss?",
    "options": [
      "0",
      "0.5",
      "1",
      "2"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-125",
    "question": "What does overfitting mean in machine learning?",
    "options": [
      "A model performs well on training data but poorly on new data",
      "A model performs poorly on all data",
      "A model is too simple",
      "A model has no parameters"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-126",
    "question": "What is the probability of rolling a 3 on a fair die?",
    "options": [
      "1/6",
      "1/3",
      "1/2",
      "2/3"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-127",
    "question": "Which of these is an example of a large language model (LLM)?",
    "options": [
      "GPT",
      "SQL",
      "HTML",
      "XML"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-128",
    "question": "In how many ways can 4 people be arranged in a line?",
    "options": [
      "4",
      "8",
      "12",
      "24"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-129",
    "question": "What is the value of 6C2?",
    "options": [
      "12",
      "15",
      "18",
      "30"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-130",
    "question": "Which of these is a classification algorithm?",
    "options": [
      "Logistic Regression",
      "Linear Regression",
      "K-Means",
      "PCA"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-131",
    "question": "What is the probability of getting a sum of 11 with two dice?",
    "options": [
      "1/18",
      "1/36",
      "1/12",
      "1/9"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-132",
    "question": "What does NLP stand for in AI?",
    "options": [
      "Natural Language Processing",
      "Neural Learning Process",
      "Network Logic Protocol",
      "Node Link Protocol"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-133",
    "question": "What is the value of 7C7?",
    "options": [
      "0",
      "1",
      "7",
      "49"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-134",
    "question": "Which of these is used for dimensionality reduction?",
    "options": [
      "PCA",
      "Linear Regression",
      "Decision Tree",
      "SVM"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-135",
    "question": "What is the probability of getting two heads in two coin tosses?",
    "options": [
      "1/4",
      "1/2",
      "3/4",
      "1"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-136",
    "question": "What does SQL stand for?",
    "options": [
      "Structured Query Language",
      "Simple Query Language",
      "Standard Query Logic",
      "System Query Language"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-137",
    "question": "Which SQL command is used to add new records?",
    "options": [
      "SELECT",
      "INSERT",
      "UPDATE",
      "DELETE"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-138",
    "question": "What is a tuple in a relational database?",
    "options": [
      "A row",
      "A column",
      "A table",
      "A key"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-139",
    "question": "What is an attribute in an ER model?",
    "options": [
      "A property of an entity",
      "A relationship",
      "A table",
      "A key"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-140",
    "question": "Which of these is a DDL command?",
    "options": [
      "CREATE",
      "SELECT",
      "INSERT",
      "UPDATE"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-141",
    "question": "What is the purpose of a unique constraint?",
    "options": [
      "To allow duplicate non-NULL values",
      "To prevent duplicate values",
      "To encrypt data",
      "To sort data"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-142",
    "question": "What is a relational database?",
    "options": [
      "Data stored in tables with relationships",
      "Data stored only in separate files",
      "Data stored only in graphs",
      "Data stored only in arrays"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-143",
    "question": "In an ER diagram, what does a rectangle represent?",
    "options": [
      "An entity",
      "An attribute",
      "A relationship",
      "A key"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-144",
    "question": "What is the purpose of a foreign key?",
    "options": [
      "To link related tables",
      "To encrypt data",
      "To sort data",
      "To back up data"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-145",
    "question": "Which of these is a type of join in SQL?",
    "options": [
      "INNER JOIN",
      "OUTER JOIN",
      "LEFT JOIN",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-146",
    "question": "What is a candidate key?",
    "options": [
      "A minimal set of attributes that uniquely identifies a record",
      "A key that can have duplicate values",
      "A key used for encryption",
      "A key used for sorting"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-147",
    "question": "What is data redundancy?",
    "options": [
      "Duplication of data",
      "Encryption of data",
      "Compression of data",
      "Deletion of data"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-148",
    "question": "Which of these is a NoSQL database?",
    "options": [
      "MongoDB",
      "MySQL",
      "Oracle Database",
      "SQL Server"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-149",
    "question": "What is an entity set?",
    "options": [
      "A collection of similar entities",
      "A collection of attributes",
      "A collection of keys",
      "A collection of tables"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-150",
    "question": "What is the purpose of the ALTER command in SQL?",
    "options": [
      "To modify a database object’s structure",
      "To delete records",
      "To insert records",
      "To retrieve records"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-151",
    "question": "In a one-to-many relationship, one record in Table A can relate to:",
    "options": [
      "One record in Table B only",
      "Many records in Table B",
      "No records in Table B",
      "All records in Table B necessarily"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-152",
    "question": "What is a schema in a database?",
    "options": [
      "The structure of the database",
      "The data values only",
      "A key",
      "A relationship"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-153",
    "question": "Which of these is a type of attribute in an ER model?",
    "options": [
      "Simple",
      "Composite",
      "Multivalued",
      "All of the above"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-154",
    "question": "What is the purpose of the DISTINCT keyword in SQL?",
    "options": [
      "To return distinct rows and eliminate duplicate result rows",
      "To add duplicate rows",
      "To sort data",
      "To encrypt data"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-155",
    "question": "What is a surrogate key?",
    "options": [
      "An artificial key used to identify a record",
      "A natural key derived from real-world data",
      "A foreign key only",
      "A composite key only"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-156",
    "question": "What is a bus topology?",
    "options": [
      "All devices connect to a single backbone cable",
      "All devices connect to a central hub",
      "All devices connect in a ring",
      "All devices connect directly to one another"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-157",
    "question": "What is packet switching?",
    "options": [
      "Data is divided into packets and sent across a network",
      "A dedicated path is established for the entire communication",
      "Data is always sent as one block",
      "Data is encrypted before transmission"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-158",
    "question": "What is the standard frequency of AC mains power in Pakistan?",
    "options": [
      "50 Hz",
      "60 Hz",
      "100 Hz",
      "25 Hz"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-159",
    "question": "Which of these is a digital pulse modulation technique?",
    "options": [
      "AM",
      "FM",
      "PCM",
      "PM"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-160",
    "question": "What is the SI unit of electrical resistance?",
    "options": [
      "Volt",
      "Ampere",
      "Ohm",
      "Watt"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-161",
    "question": "What is a mesh topology?",
    "options": [
      "Every device is connected to every other device",
      "All devices connect to a central hub",
      "All devices share a single bus",
      "Devices connect in a ring"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-162",
    "question": "What is the SI unit of electric current?",
    "options": [
      "Volt",
      "Ampere",
      "Ohm",
      "Watt"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-163",
    "question": "What is circuit switching?",
    "options": [
      "A dedicated communication path is established",
      "Data is divided into independently routed packets",
      "Data is always broadcast to all devices",
      "Data is encrypted"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-164",
    "question": "What is the difference between analog and digital signals?",
    "options": [
      "Analog is continuous, while digital is discrete",
      "Analog is discrete, while digital is continuous",
      "Both are always continuous",
      "Both are always discrete"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-165",
    "question": "What is the SI unit of electrical power?",
    "options": [
      "Volt",
      "Ampere",
      "Ohm",
      "Watt"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-166",
    "question": "What is the Waterfall model?",
    "options": [
      "A sequential software development model",
      "An iterative model",
      "A testing model only",
      "A design model only"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-167",
    "question": "What is Agile methodology?",
    "options": [
      "An iterative and incremental approach",
      "A strictly sequential approach",
      "A testing approach only",
      "A design approach only"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-168",
    "question": "What is a use case diagram?",
    "options": [
      "A diagram showing interactions between actors and a system",
      "A database schema diagram",
      "A network topology diagram",
      "A class structure diagram"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-169",
    "question": "What is unit testing?",
    "options": [
      "Testing individual components or units",
      "Testing the entire system",
      "Testing only component integration",
      "Testing only system performance"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-170",
    "question": "What is the Spiral model?",
    "options": [
      "A risk-driven iterative software development model",
      "A strictly sequential model",
      "A testing model only",
      "A design model only"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-171",
    "question": "What is regression testing?",
    "options": [
      "Testing to ensure changes have not broken existing functionality",
      "Testing only brand-new features",
      "Testing only performance",
      "Testing only security"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-172",
    "question": "What is a class diagram?",
    "options": [
      "A diagram showing classes and their relationships",
      "A use case diagram",
      "A network diagram",
      "A deployment-only diagram"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-173",
    "question": "What is black-box testing?",
    "options": [
      "Testing software without relying on knowledge of its internal code",
      "Testing with full knowledge of the internal code",
      "Testing performance only",
      "Testing security only"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-174",
    "question": "What is white-box testing?",
    "options": [
      "Testing with knowledge of the software’s internal structure or code",
      "Testing without knowledge of the internal code",
      "Testing performance only",
      "Testing security only"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-175",
    "question": "What is a prototype in software engineering?",
    "options": [
      "An early sample or model of the software",
      "The final released product",
      "A test case",
      "A design document only"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-176",
    "question": "What is the national animal of Pakistan?",
    "options": [
      "Lion",
      "Markhor",
      "Tiger",
      "Elephant"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-177",
    "question": "Which is the largest desert in the world by area?",
    "options": [
      "Sahara",
      "Antarctica",
      "Gobi",
      "Arabian"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-178",
    "question": "What is the chemical symbol for gold?",
    "options": [
      "Au",
      "Ag",
      "Fe",
      "Cu"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-179",
    "question": "Who is known as the Father of the Nation in Pakistan?",
    "options": [
      "Allama Iqbal",
      "Quaid-e-Azam Muhammad Ali Jinnah",
      "Liaquat Ali Khan",
      "Sir Syed Ahmad Khan"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-180",
    "question": "What is the capital of France?",
    "options": [
      "London",
      "Paris",
      "Berlin",
      "Rome"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-181",
    "question": "Which is the hardest naturally occurring substance?",
    "options": [
      "Gold",
      "Iron",
      "Diamond",
      "Silver"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-182",
    "question": "What is the largest mammal in the world?",
    "options": [
      "Elephant",
      "Blue whale",
      "Giraffe",
      "Hippopotamus"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-183",
    "question": "Which planet is closest to the Sun?",
    "options": [
      "Venus",
      "Mercury",
      "Earth",
      "Mars"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-184",
    "question": "What is the national language of Pakistan?",
    "options": [
      "English",
      "Urdu",
      "Punjabi",
      "Sindhi"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-185",
    "question": "Which is the smallest continent by land area?",
    "options": [
      "Europe",
      "Australia",
      "Antarctica",
      "South America"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-186",
    "question": "What is the chemical symbol for sodium?",
    "options": [
      "Na",
      "S",
      "So",
      "N"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-187",
    "question": "Who is commonly credited with inventing the practical telephone?",
    "options": [
      "Thomas Edison",
      "Alexander Graham Bell",
      "Nikola Tesla",
      "Guglielmo Marconi"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-188",
    "question": "Which is the largest country in the world by area?",
    "options": [
      "China",
      "United States",
      "Russia",
      "Canada"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-189",
    "question": "Which is the highest mountain above sea level?",
    "options": [
      "K2",
      "Mount Everest",
      "Nanga Parbat",
      "Kangchenjunga"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-190",
    "question": "What is the currency of Japan?",
    "options": [
      "Yuan",
      "Yen",
      "Won",
      "Ringgit"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-191",
    "question": "Choose the synonym of “brave”.",
    "options": [
      "Cowardly",
      "Courageous",
      "Weak",
      "Timid"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-192",
    "question": "Choose the antonym of “ancient”.",
    "options": [
      "Old",
      "Modern",
      "Antique",
      "Past"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-193",
    "question": "Complete the sentence: “They ___ playing cricket since morning.”",
    "options": [
      "is",
      "are",
      "have been",
      "was"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-194",
    "question": "Choose the idiom that means “to start a task”.",
    "options": [
      "Get going",
      "Get up",
      "Get out",
      "Get over"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-195",
    "question": "Choose the grammatically correct sentence.",
    "options": [
      "She is more taller than me.",
      "She is taller than me.",
      "She is tallest than me.",
      "She is more tall than me."
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-196",
    "question": "What is the mean of 5, 10, 15, 20, and 25?",
    "options": [
      "10",
      "15",
      "20",
      "25"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-197",
    "question": "What is the median of 2, 4, 6, 8, and 10?",
    "options": [
      "4",
      "6",
      "8",
      "10"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-198",
    "question": "If a car travels 80 km in 2 hours, what is its average speed?",
    "options": [
      "20 km/h",
      "40 km/h",
      "60 km/h",
      "80 km/h"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-199",
    "question": "What is the probability of rolling an odd number on a fair six-sided die?",
    "options": [
      "1/6",
      "1/3",
      "1/2",
      "2/3"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-200",
    "question": "What is the mode of 1, 2, 2, 3, and 4?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-201",
    "question": "What does DBMS stand for?",
    "options": [
      "Data Base Management System",
      "Database Management System",
      "Digital Base Management System",
      "Data Block Management System"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-202",
    "question": "Which SQL command is used to delete records from a table?",
    "options": [
      "REMOVE",
      "DELETE",
      "DROP",
      "ERASE"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-203",
    "question": "What is the main feature of a primary key?",
    "options": [
      "It allows duplicate values",
      "It uniquely identifies each record",
      "It is always numeric",
      "It is used for encryption"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-256",
    "question": "What does DC stand for in electrical engineering?",
    "options": [
      "Direct Current",
      "Digital Current",
      "Data Current",
      "Dual Current"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-257",
    "question": "What does AC stand for in electrical engineering?",
    "options": [
      "Alternating Current",
      "Analog Current",
      "Active Current",
      "Access Current"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-258",
    "question": "What is the main function of a resistor in a circuit?",
    "options": [
      "To limit current",
      "To increase voltage",
      "To store current",
      "To amplify signals"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-259",
    "question": "What does a capacitor store?",
    "options": [
      "Electric charge",
      "Current",
      "Resistance",
      "Power"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-260",
    "question": "What form of energy does an inductor store?",
    "options": [
      "Energy in a magnetic field",
      "Electric charge",
      "Voltage",
      "Resistance"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-261",
    "question": "What does a transformer do?",
    "options": [
      "Steps AC voltage up or down",
      "Stores current",
      "Amplifies signals",
      "Encrypts data"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-262",
    "question": "How does data travel through a fiber-optic cable?",
    "options": [
      "As pulses of light",
      "Through electric current",
      "Through radio waves",
      "Through a magnetic field"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-263",
    "question": "What are the main components of a coaxial cable?",
    "options": [
      "A central conductor, an insulating layer, and an outer conductive shield",
      "Only a fiber-optic strand",
      "Only an uninsulated copper wire",
      "Wireless components"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-264",
    "question": "Why are wires twisted together in a twisted-pair cable?",
    "options": [
      "To reduce electromagnetic interference and crosstalk",
      "To increase speed in every situation",
      "To reduce the cable's length",
      "To increase the cable's size"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-265",
    "question": "What is the main purpose of switching in a computer network?",
    "options": [
      "To forward data within a network to the intended device",
      "To encrypt all data",
      "To compress data",
      "To store data"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-266",
    "question": "What is the national flower of Pakistan?",
    "options": [
      "Rose",
      "Jasmine",
      "Tulip",
      "Sunflower"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-267",
    "question": "What is the national bird of Pakistan?",
    "options": [
      "Eagle",
      "Chukar partridge",
      "Parrot",
      "Peacock"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-268",
    "question": "What is the national tree of Pakistan?",
    "options": [
      "Neem",
      "Deodar",
      "Banyan",
      "Peepal"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-269",
    "question": "What is the largest ocean in the world?",
    "options": [
      "Atlantic Ocean",
      "Indian Ocean",
      "Pacific Ocean",
      "Arctic Ocean"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-270",
    "question": "Which is the smallest continent by land area?",
    "options": [
      "Europe",
      "Australia",
      "Antarctica",
      "South America"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-271",
    "question": "Which river is traditionally listed as the longest in the world?",
    "options": [
      "Amazon",
      "Nile",
      "Indus",
      "Yangtze"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-272",
    "question": "What is the largest desert in the world by area?",
    "options": [
      "Sahara",
      "Antarctica",
      "Gobi",
      "Arabian Desert"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-273",
    "question": "Which is the hardest naturally occurring substance?",
    "options": [
      "Gold",
      "Iron",
      "Diamond",
      "Silver"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-274",
    "question": "What is the largest mammal in the world?",
    "options": [
      "Elephant",
      "Blue whale",
      "Giraffe",
      "Hippopotamus"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-275",
    "question": "Which planet is closest to the Sun?",
    "options": [
      "Venus",
      "Mercury",
      "Earth",
      "Mars"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-276",
    "question": "What is the chemical symbol for gold?",
    "options": [
      "Au",
      "Ag",
      "Fe",
      "Cu"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-277",
    "question": "What is the chemical symbol for sodium?",
    "options": [
      "Na",
      "S",
      "So",
      "N"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-278",
    "question": "What is the chemical formula for water?",
    "options": [
      "H2O",
      "CO2",
      "O2",
      "NaCl"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-279",
    "question": "Who is commonly credited with inventing the practical telephone?",
    "options": [
      "Thomas Edison",
      "Alexander Graham Bell",
      "Nikola Tesla",
      "Guglielmo Marconi"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-280",
    "question": "Which is the largest country in the world by area?",
    "options": [
      "China",
      "United States",
      "Russia",
      "Canada"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-281",
    "question": "Which is the highest mountain above sea level?",
    "options": [
      "K2",
      "Mount Everest",
      "Nanga Parbat",
      "Kangchenjunga"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-282",
    "question": "What is the currency of Japan?",
    "options": [
      "Yuan",
      "Yen",
      "Won",
      "Ringgit"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-283",
    "question": "What is the capital of France?",
    "options": [
      "London",
      "Paris",
      "Berlin",
      "Rome"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-284",
    "question": "What is the national animal of Pakistan?",
    "options": [
      "Lion",
      "Markhor",
      "Tiger",
      "Elephant"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-285",
    "question": "What is the national language of Pakistan?",
    "options": [
      "English",
      "Urdu",
      "Punjabi",
      "Sindhi"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-286",
    "question": "Choose the synonym of “brave”.",
    "options": [
      "Cowardly",
      "Courageous",
      "Weak",
      "Timid"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-287",
    "question": "Choose the antonym of “ancient”.",
    "options": [
      "Old",
      "Modern",
      "Antique",
      "Past"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-288",
    "question": "Choose the grammatically correct sentence.",
    "options": [
      "She is more taller than me.",
      "She is taller than me.",
      "She is tallest than me.",
      "She is more tall than me."
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-289",
    "question": "Which idiom means “to start a task or make a start”?",
    "options": [
      "Get going",
      "Get up",
      "Get out",
      "Get over"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-290",
    "question": "Choose the synonym of “abundant”.",
    "options": [
      "Scarce",
      "Plentiful",
      "Rare",
      "Limited"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-291",
    "question": "What does the phrasal verb “give up” mean?",
    "options": [
      "To quit",
      "To take",
      "To donate",
      "To follow"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-292",
    "question": "Choose the grammatically correct sentence.",
    "options": [
      "He don't like tea.",
      "He doesn't like tea.",
      "He not like tea.",
      "He no like tea."
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-293",
    "question": "Which of the following is a common workplace for a teacher?",
    "options": [
      "School",
      "Hospital",
      "Airport",
      "Restaurant"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-294",
    "question": "What does “comprehension” mean?",
    "options": [
      "Understanding",
      "Writing",
      "Speaking",
      "Memorizing"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-295",
    "question": "Which spelling is correct?",
    "options": [
      "Recieve",
      "Receive",
      "Receeve",
      "Receve"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-296",
    "question": "What is the mean of 5, 10, 15, 20, and 25?",
    "options": [
      "10",
      "15",
      "20",
      "25"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-297",
    "question": "What is the median of 2, 4, 6, 8, and 10?",
    "options": [
      "4",
      "6",
      "8",
      "10"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-298",
    "question": "If a car travels 80 km in 2 hours, what is its average speed?",
    "options": [
      "20 km/h",
      "40 km/h",
      "60 km/h",
      "80 km/h"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-299",
    "question": "What is the probability of rolling an odd number on a fair six-sided die?",
    "options": [
      "1/6",
      "1/3",
      "1/2",
      "2/3"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-300",
    "question": "What is the mode of 1, 2, 2, 3, and 4?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-301",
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
    "id": "nccia-302",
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
    "id": "nccia-303",
    "question": "What is the national animal of Pakistan?",
    "options": [
      "Lion",
      "Markhor",
      "Tiger",
      "Elephant"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-304",
    "question": "What is the national flower of Pakistan?",
    "options": [
      "Rose",
      "Jasmine",
      "Tulip",
      "Sunflower"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-305",
    "question": "What is the national language of Pakistan?",
    "options": [
      "English",
      "Urdu",
      "Punjabi",
      "Sindhi"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-306",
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
    "id": "nccia-307",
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
    "id": "nccia-308",
    "question": "Which is the smallest continent by land area?",
    "options": [
      "Europe",
      "Australia",
      "Antarctica",
      "South America"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-309",
    "question": "Which river is traditionally listed as the longest in the world?",
    "options": [
      "Amazon",
      "Nile",
      "Indus",
      "Yangtze"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-310",
    "question": "Which is the largest hot desert in the world?",
    "options": [
      "Sahara",
      "Thar",
      "Gobi",
      "Arabian"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-311",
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
    "id": "nccia-312",
    "question": "Which planet is closest to the Sun?",
    "options": [
      "Venus",
      "Mercury",
      "Earth",
      "Mars"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-313",
    "question": "What is the chemical formula for water?",
    "options": [
      "H2O",
      "CO2",
      "O2",
      "NaCl"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-314",
    "question": "What is the chemical symbol for gold?",
    "options": [
      "Au",
      "Ag",
      "Fe",
      "Cu"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-315",
    "question": "Which is the hardest naturally occurring substance?",
    "options": [
      "Gold",
      "Iron",
      "Diamond",
      "Silver"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-316",
    "question": "What is the largest mammal in the world?",
    "options": [
      "Elephant",
      "Blue whale",
      "Giraffe",
      "Hippopotamus"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-317",
    "question": "What is the boiling point of water at sea level under standard atmospheric pressure?",
    "options": [
      "90°C",
      "100°C",
      "110°C",
      "120°C"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-318",
    "question": "Which gas is most abundant in Earth's atmosphere?",
    "options": [
      "Oxygen",
      "Nitrogen",
      "Carbon dioxide",
      "Hydrogen"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-319",
    "question": "Who is commonly credited with inventing the practical telephone?",
    "options": [
      "Thomas Edison",
      "Alexander Graham Bell",
      "Nikola Tesla",
      "Guglielmo Marconi"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-320",
    "question": "What is the capital of France?",
    "options": [
      "London",
      "Paris",
      "Berlin",
      "Rome"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-321",
    "question": "What is the currency of Japan?",
    "options": [
      "Yuan",
      "Yen",
      "Won",
      "Ringgit"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-322",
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
    "id": "nccia-323",
    "question": "Which is the largest country in the world by area?",
    "options": [
      "China",
      "USA",
      "Russia",
      "Canada"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-324",
    "question": "Which is the highest mountain in the world above sea level?",
    "options": [
      "K2",
      "Mount Everest",
      "Nanga Parbat",
      "Kangchenjunga"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-325",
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
    "id": "nccia-326",
    "question": "Who is known as the Father of the Nation in Pakistan?",
    "options": [
      "Allama Iqbal",
      "Quaid-e-Azam",
      "Liaquat Ali Khan",
      "Sir Syed"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-327",
    "question": "What is the national bird of Pakistan?",
    "options": [
      "Eagle",
      "Chukar partridge",
      "Parrot",
      "Peacock"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-328",
    "question": "What is the national tree of Pakistan?",
    "options": [
      "Neem",
      "Deodar",
      "Banyan",
      "Peepal"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-329",
    "question": "What is the capital of Saudi Arabia?",
    "options": [
      "Jeddah",
      "Riyadh",
      "Mecca",
      "Medina"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-330",
    "question": "What is the capital of China?",
    "options": [
      "Shanghai",
      "Beijing",
      "Hong Kong",
      "Guangzhou"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-331",
    "question": "Which is the largest continent by area?",
    "options": [
      "Africa",
      "Asia",
      "Europe",
      "North America"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-332",
    "question": "What is the approximate speed of light in a vacuum?",
    "options": [
      "3 × 10^8 m/s",
      "3 × 10^6 m/s",
      "3 × 10^10 m/s",
      "3 × 10^5 m/s"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-333",
    "question": "What is the chemical symbol for sodium?",
    "options": [
      "Na",
      "S",
      "So",
      "N"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-334",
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
    "id": "nccia-335",
    "question": "What is the capital of Turkey?",
    "options": [
      "Istanbul",
      "Ankara",
      "Izmir",
      "Bursa"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-336",
    "question": "Which country gifted the Statue of Liberty to the USA?",
    "options": [
      "UK",
      "France",
      "Germany",
      "Italy"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-337",
    "question": "What is the largest island in the world, excluding continental landmasses?",
    "options": [
      "Greenland",
      "Madagascar",
      "Borneo",
      "Sumatra"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-338",
    "question": "Which continent contains the coldest place on Earth?",
    "options": [
      "Arctic",
      "Antarctica",
      "Asia",
      "North America"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-339",
    "question": "What is the capital of Australia?",
    "options": [
      "Sydney",
      "Melbourne",
      "Canberra",
      "Perth"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-340",
    "question": "Which is the largest bay in the world?",
    "options": [
      "Bay of Bengal",
      "Hudson Bay",
      "Bay of Biscay",
      "Gulf of Mexico"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-341",
    "question": "Who discovered penicillin?",
    "options": [
      "Alexander Fleming",
      "Louis Pasteur",
      "Robert Koch",
      "Edward Jenner"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-342",
    "question": "What is the chemical symbol for iron?",
    "options": [
      "Fe",
      "Ir",
      "In",
      "F"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-343",
    "question": "Which is the largest planet in the solar system?",
    "options": [
      "Saturn",
      "Jupiter",
      "Neptune",
      "Uranus"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-344",
    "question": "What is the national sport of Pakistan?",
    "options": [
      "Cricket",
      "Hockey",
      "Football",
      "Squash"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-345",
    "question": "In which year did Pakistan gain independence?",
    "options": [
      "1945",
      "1946",
      "1947",
      "1948"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-346",
    "question": "What is the capital of Germany?",
    "options": [
      "Munich",
      "Berlin",
      "Hamburg",
      "Frankfurt"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-347",
    "question": "Which is the deepest ocean?",
    "options": [
      "Atlantic",
      "Indian",
      "Pacific",
      "Arctic"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-348",
    "question": "What is the chemical symbol for silver?",
    "options": [
      "Ag",
      "Au",
      "Si",
      "Sr"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-349",
    "question": "Who was the first Prime Minister of Pakistan?",
    "options": [
      "Liaquat Ali Khan",
      "Khawaja Nazimuddin",
      "Muhammad Ali Bogra",
      "Chaudhry Muhammad Ali"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-350",
    "question": "Which is the largest lake in the world by surface area?",
    "options": [
      "Lake Superior",
      "Caspian Sea",
      "Lake Victoria",
      "Lake Baikal"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-351",
    "question": "Choose the synonym of “abundant”.",
    "options": [
      "Scarce",
      "Plentiful",
      "Rare",
      "Limited"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-352",
    "question": "Choose the synonym of “brave”.",
    "options": [
      "Cowardly",
      "Courageous",
      "Weak",
      "Timid"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-353",
    "question": "Choose the antonym of “ancient”.",
    "options": [
      "Old",
      "Modern",
      "Antique",
      "Past"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-354",
    "question": "Choose the antonym of “happy”.",
    "options": [
      "Joyful",
      "Sad",
      "Glad",
      "Cheerful"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-355",
    "question": "Complete the sentence: “She ___ to school every day.”",
    "options": [
      "go",
      "goes",
      "going",
      "gone"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-356",
    "question": "Complete the sentence: “They ___ playing cricket since morning.”",
    "options": [
      "is",
      "are",
      "have been",
      "was"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-357",
    "question": "Choose the grammatically correct sentence.",
    "options": [
      "He don't like tea.",
      "He doesn't like tea.",
      "He not like tea.",
      "He no like tea."
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-358",
    "question": "Choose the grammatically correct sentence.",
    "options": [
      "She is more taller than me.",
      "She is taller than me.",
      "She is tallest than me.",
      "She is more tall than me."
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-359",
    "question": "Which phrasal verb means “to quit”?",
    "options": [
      "Give in",
      "Give up",
      "Give away",
      "Give back"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-360",
    "question": "Which idiom means “to start a task or make a start”?",
    "options": [
      "Get going",
      "Get up",
      "Get out",
      "Get over"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-361",
    "question": "Which option gives a profession followed by a common workplace, like “Doctor : Hospital”?",
    "options": [
      "Teacher : School",
      "Pilot : Airplane",
      "Book : Library",
      "Chef : Recipe"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-362",
    "question": "Which pair shows an object followed by its primary action, like “Pen : Write”?",
    "options": [
      "Knife : Cut",
      "Book : Paper",
      "Chair : Wood",
      "Table : Room"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-363",
    "question": "Choose the correct spelling.",
    "options": [
      "Recieve",
      "Receive",
      "Receeve",
      "Receve"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-364",
    "question": "Choose the correct spelling.",
    "options": [
      "Occasion",
      "Ocasion",
      "Occassion",
      "Ocation"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-365",
    "question": "What is a synonym of “comprehension”?",
    "options": [
      "Understanding",
      "Writing",
      "Reading",
      "Speaking"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-366",
    "question": "What is a synonym of “rapid”?",
    "options": [
      "Slow",
      "Fast",
      "Steady",
      "Late"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-367",
    "question": "What is the antonym of “difficult”?",
    "options": [
      "Hard",
      "Easy",
      "Tough",
      "Complex"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-368",
    "question": "What is the antonym of “generous”?",
    "options": [
      "Kind",
      "Miserly",
      "Giving",
      "Helpful"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-369",
    "question": "Complete the sentence: “If I ___ rich, I would travel the world.”",
    "options": [
      "am",
      "was",
      "were",
      "be"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-370",
    "question": "Complete the sentence: “He has been living here ___ 2010.”",
    "options": [
      "for",
      "since",
      "from",
      "at"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-371",
    "question": "Choose the correct passive voice of “She writes a letter.”",
    "options": [
      "A letter is written by her.",
      "A letter was written by her.",
      "A letter has written by her.",
      "A letter is being written by her."
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-372",
    "question": "Choose the correct article: “He is ___ honest man.”",
    "options": [
      "a",
      "an",
      "the",
      "no article"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-373",
    "question": "Choose the correct preposition: “She is good ___ mathematics.”",
    "options": [
      "in",
      "at",
      "on",
      "for"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-374",
    "question": "Choose the correct preposition: “He died ___ malaria.”",
    "options": [
      "of",
      "from",
      "by",
      "with"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-375",
    "question": "What does the idiom “Once in a blue moon” mean?",
    "options": [
      "Very often",
      "Very rarely",
      "Never",
      "Always"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-376",
    "question": "What does the idiom “Break the ice” mean?",
    "options": [
      "To start a conversation",
      "To break something",
      "To end a conversation",
      "To make ice"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-377",
    "question": "Choose the synonym of “obsolete”.",
    "options": [
      "Modern",
      "Outdated",
      "New",
      "Fresh"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-378",
    "question": "Choose the antonym of “expand”.",
    "options": [
      "Grow",
      "Contract",
      "Increase",
      "Enlarge"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-379",
    "question": "Complete the sentence: “Neither of the boys ___ present.”",
    "options": [
      "were",
      "was",
      "are",
      "have"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-380",
    "question": "Complete the sentence: “Each of the students ___ a book.”",
    "options": [
      "have",
      "has",
      "are",
      "were"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-381",
    "question": "Choose the grammatically correct sentence.",
    "options": [
      "I have visited Paris last year.",
      "I visited Paris last year.",
      "I had visited Paris last year.",
      "I visit Paris last year."
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-382",
    "question": "Choose the grammatically correct sentence.",
    "options": [
      "She suggested me to go.",
      "She suggested that I should go.",
      "She suggested me go.",
      "She suggested I go."
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-383",
    "question": "What is a synonym of “vivid”?",
    "options": [
      "Dull",
      "Bright",
      "Dark",
      "Faint"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-384",
    "question": "What is the antonym of “optimistic”?",
    "options": [
      "Hopeful",
      "Pessimistic",
      "Positive",
      "Confident"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-385",
    "question": "Choose the correct word: “The ___ of the story is that honesty matters.”",
    "options": [
      "moral",
      "morale",
      "morral",
      "morals"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-386",
    "question": "Choose the correct word: “The team’s ___ remained high after the victory.”",
    "options": [
      "moral",
      "morale",
      "morral",
      "morals"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-387",
    "question": "What does “Text Completion” generally require?",
    "options": [
      "Filling in the blanks",
      "Writing an essay",
      "Reading aloud",
      "Translating"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-388",
    "question": "What does “Sentence Equivalence” test?",
    "options": [
      "Selecting two choices that produce sentences with similar meanings",
      "Finding antonyms",
      "Writing sentences",
      "Translating sentences"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-389",
    "question": "Choose the synonym of “meticulous”.",
    "options": [
      "Careless",
      "Careful",
      "Hasty",
      "Rough"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-390",
    "question": "Choose the antonym of “transparent”.",
    "options": [
      "Clear",
      "Opaque",
      "Visible",
      "Bright"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-391",
    "question": "Complete the sentence: “Hardly had I reached the station ___ the train left.”",
    "options": [
      "than",
      "when",
      "then",
      "that"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-392",
    "question": "Complete the sentence: “No sooner had he arrived ___ he was asked to leave.”",
    "options": [
      "than",
      "when",
      "then",
      "that"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-393",
    "question": "What does the idiom “To let the cat out of the bag” mean?",
    "options": [
      "To reveal a secret",
      "To free a cat",
      "To hide something",
      "To buy a cat"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-394",
    "question": "What does the idiom “A blessing in disguise” mean?",
    "options": [
      "A hidden benefit",
      "A curse",
      "A disguise",
      "A blessing"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-395",
    "question": "Choose the synonym of “diligent”.",
    "options": [
      "Lazy",
      "Hardworking",
      "Idle",
      "Slow"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-396",
    "question": "What is the antonym of “scarce”?",
    "options": [
      "Rare",
      "Abundant",
      "Limited",
      "Few"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-397",
    "question": "Choose the grammatically correct sentence.",
    "options": [
      "The news are good.",
      "The news is good.",
      "The news were good.",
      "The news have good."
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-398",
    "question": "Choose the grammatically correct sentence.",
    "options": [
      "Mathematics are my favorite subject.",
      "Mathematics is my favorite subject.",
      "Mathematics were my favorite subject.",
      "Mathematics have my favorite subject."
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-399",
    "question": "Choose the synonym of “candid”.",
    "options": [
      "Honest",
      "Dishonest",
      "Secretive",
      "Shy"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-400",
    "question": "What is the antonym of “benevolent”?",
    "options": [
      "Kind",
      "Malevolent",
      "Generous",
      "Helpful"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-401",
    "question": "How many pillars of Islam are there?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-402",
    "question": "What is the first pillar of Islam?",
    "options": [
      "Salah",
      "Shahadah",
      "Zakat",
      "Sawm"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-403",
    "question": "How many times a day is Salah obligatory?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-404",
    "question": "What is the holy book of Islam?",
    "options": [
      "Torah",
      "Bible",
      "Quran",
      "Zabur"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-405",
    "question": "In which month do Muslims fast?",
    "options": [
      "Shawwal",
      "Ramadan",
      "Rajab",
      "Muharram"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-406",
    "question": "What is the pilgrimage to Makkah called?",
    "options": [
      "Umrah",
      "Hajj",
      "Ziyarat",
      "Sadaqah"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-407",
    "question": "What is the standard Zakat rate on eligible savings and other qualifying wealth held for one lunar year?",
    "options": [
      "1%",
      "2.5%",
      "5%",
      "10%"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-408",
    "question": "Who is the final Prophet in Islam?",
    "options": [
      "Prophet Isa (AS)",
      "Prophet Musa (AS)",
      "Prophet Muhammad (PBUH)",
      "Prophet Ibrahim (AS)"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-409",
    "question": "In which city was Prophet Muhammad (PBUH) born?",
    "options": [
      "Madinah",
      "Makkah",
      "Taif",
      "Jerusalem"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-410",
    "question": "Which mosque is traditionally regarded as the first mosque built in Islam?",
    "options": [
      "Masjid-e-Nabawi",
      "Masjid-e-Quba",
      "Masjid-e-Aqsa",
      "Masjid-e-Haram"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-411",
    "question": "How many Surahs are in the Quran?",
    "options": [
      "100",
      "110",
      "114",
      "120"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-412",
    "question": "What is the first Surah of the Quran?",
    "options": [
      "Surah Al-Baqarah",
      "Surah Al-Fatiha",
      "Surah Al-Ikhlas",
      "Surah Al-Nas"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-413",
    "question": "What is the longest Surah of the Quran?",
    "options": [
      "Surah Al-Fatiha",
      "Surah Al-Baqarah",
      "Surah Al-Imran",
      "Surah Al-Nisa"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-414",
    "question": "Who was the first Caliph of Islam?",
    "options": [
      "Hazrat Umar (RA)",
      "Hazrat Abu Bakr (RA)",
      "Hazrat Uthman (RA)",
      "Hazrat Ali (RA)"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-415",
    "question": "Who was the second Caliph of Islam?",
    "options": [
      "Hazrat Abu Bakr (RA)",
      "Hazrat Umar (RA)",
      "Hazrat Uthman (RA)",
      "Hazrat Ali (RA)"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-416",
    "question": "Which angel brought revelation to Prophet Muhammad (PBUH)?",
    "options": [
      "Hazrat Mikail (AS)",
      "Hazrat Jibrail (AS)",
      "Hazrat Israfil (AS)",
      "Hazrat Izrail (AS)"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-417",
    "question": "In which direction do Muslims face during Salah?",
    "options": [
      "East",
      "West",
      "Towards the Kaaba",
      "Towards Madinah"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-418",
    "question": "Which night is popularly known as the Night of Forgiveness in South Asian Muslim tradition?",
    "options": [
      "Shab-e-Barat",
      "Shab-e-Qadr",
      "Shab-e-Miraj",
      "Shab-e-Jumma"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-419",
    "question": "In which Islamic month did the Battle of Badr take place?",
    "options": [
      "Ramadan",
      "Shawwal",
      "Muharram",
      "Rajab"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-420",
    "question": "What is the meaning of Islam?",
    "options": [
      "Submission to God and peace",
      "War",
      "Prayer",
      "Charity"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-421",
    "question": "How many obligatory (Fard) Rakats are in Fajr prayer?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-422",
    "question": "How many obligatory (Fard) Rakats are in Maghrib prayer?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-423",
    "question": "What was the name of Prophet Muhammad's (PBUH) mother?",
    "options": [
      "Hazrat Aminah",
      "Hazrat Khadijah",
      "Hazrat Fatimah",
      "Hazrat Ayesha"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-424",
    "question": "What was the name of Prophet Muhammad's (PBUH) father?",
    "options": [
      "Abdullah",
      "Abu Talib",
      "Abdul Muttalib",
      "Hamza"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-425",
    "question": "Which Surah is commonly referred to as the “Heart of the Quran”?",
    "options": [
      "Surah Al-Fatiha",
      "Surah Yaseen",
      "Surah Al-Ikhlas",
      "Surah Al-Kausar"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-426",
    "question": "What is the first month of the Islamic calendar?",
    "options": [
      "Ramadan",
      "Muharram",
      "Shawwal",
      "Rajab"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-427",
    "question": "What is the last month of the Islamic calendar?",
    "options": [
      "Muharram",
      "Ramadan",
      "Dhul Hijjah",
      "Shawwal"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-428",
    "question": "How many days are there in an Islamic lunar month?",
    "options": [
      "28 or 29",
      "29 or 30",
      "30 or 31",
      "31 or 32"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-429",
    "question": "According to a well-known hadith, what may be granted to a person who fasts Ramadan with faith and seeking reward?",
    "options": [
      "Forgiveness of previous sins",
      "Wealth",
      "Good health",
      "Knowledge"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-430",
    "question": "What is the name of the well near the Kaaba?",
    "options": [
      "Zamzam",
      "Kausar",
      "Salsabil",
      "Tasneem"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-431",
    "question": "What is the capital of Italy?",
    "options": [
      "Milan",
      "Rome",
      "Venice",
      "Naples"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-432",
    "question": "What is the capital of Spain?",
    "options": [
      "Barcelona",
      "Madrid",
      "Valencia",
      "Seville"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-433",
    "question": "What is the capital of Russia?",
    "options": [
      "St. Petersburg",
      "Moscow",
      "Kazan",
      "Novosibirsk"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-434",
    "question": "What is the capital of Canada?",
    "options": [
      "Toronto",
      "Vancouver",
      "Ottawa",
      "Montreal"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-435",
    "question": "What is the capital of Brazil?",
    "options": [
      "Rio de Janeiro",
      "São Paulo",
      "Brasília",
      "Salvador"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-436",
    "question": "What is the largest island in the world, excluding continental landmasses?",
    "options": [
      "Greenland",
      "Madagascar",
      "Borneo",
      "Sumatra"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-437",
    "question": "Which continent contains the coldest place on Earth?",
    "options": [
      "Arctic",
      "Antarctica",
      "Siberia",
      "Alaska"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-438",
    "question": "What is the capital of Australia?",
    "options": [
      "Sydney",
      "Melbourne",
      "Canberra",
      "Perth"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-439",
    "question": "Who discovered penicillin?",
    "options": [
      "Alexander Fleming",
      "Louis Pasteur",
      "Robert Koch",
      "Edward Jenner"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-440",
    "question": "What is the chemical symbol for iron?",
    "options": [
      "Fe",
      "Ir",
      "In",
      "F"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-441",
    "question": "Which is the largest planet in the solar system?",
    "options": [
      "Saturn",
      "Jupiter",
      "Neptune",
      "Uranus"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-442",
    "question": "What is traditionally recognized as the national sport of Pakistan?",
    "options": [
      "Cricket",
      "Field hockey",
      "Football",
      "Squash"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-443",
    "question": "In which year did Pakistan gain independence?",
    "options": [
      "1945",
      "1946",
      "1947",
      "1948"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-444",
    "question": "What is the capital of Germany?",
    "options": [
      "Munich",
      "Berlin",
      "Hamburg",
      "Frankfurt"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-445",
    "question": "Which is the deepest ocean?",
    "options": [
      "Atlantic",
      "Indian",
      "Pacific",
      "Arctic"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-446",
    "question": "What is the chemical symbol for silver?",
    "options": [
      "Ag",
      "Au",
      "Si",
      "Sr"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-447",
    "question": "Who was the first Prime Minister of Pakistan?",
    "options": [
      "Liaquat Ali Khan",
      "Khawaja Nazimuddin",
      "Muhammad Ali Bogra",
      "Chaudhry Muhammad Ali"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-448",
    "question": "Which is the largest lake in the world by surface area?",
    "options": [
      "Lake Superior",
      "Caspian Sea",
      "Lake Victoria",
      "Lake Baikal"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-449",
    "question": "What is the capital of Saudi Arabia?",
    "options": [
      "Jeddah",
      "Riyadh",
      "Mecca",
      "Medina"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-450",
    "question": "What is the capital of China?",
    "options": [
      "Shanghai",
      "Beijing",
      "Hong Kong",
      "Guangzhou"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-451",
    "question": "Which is the largest continent by area?",
    "options": [
      "Africa",
      "Asia",
      "Europe",
      "North America"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-452",
    "question": "What is the approximate speed of light in a vacuum?",
    "options": [
      "3 × 10^8 m/s",
      "3 × 10^6 m/s",
      "3 × 10^10 m/s",
      "3 × 10^5 m/s"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-453",
    "question": "What is the chemical symbol for sodium?",
    "options": [
      "Na",
      "S",
      "So",
      "N"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-454",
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
    "id": "nccia-455",
    "question": "What is the capital of Turkey?",
    "options": [
      "Istanbul",
      "Ankara",
      "Izmir",
      "Bursa"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-456",
    "question": "Which country gifted the Statue of Liberty to the USA?",
    "options": [
      "UK",
      "France",
      "Germany",
      "Italy"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-457",
    "question": "What is the largest island in the world, excluding continental landmasses?",
    "options": [
      "Greenland",
      "Madagascar",
      "Borneo",
      "Sumatra"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-458",
    "question": "Which continent contains the coldest place on Earth?",
    "options": [
      "Arctic",
      "Antarctica",
      "Siberia",
      "Alaska"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-459",
    "question": "What is the capital of Australia?",
    "options": [
      "Sydney",
      "Melbourne",
      "Canberra",
      "Perth"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-460",
    "question": "Which is the largest bay in the world?",
    "options": [
      "Bay of Bengal",
      "Hudson Bay",
      "Bay of Biscay",
      "Gulf of Mexico"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-461",
    "question": "Who discovered penicillin?",
    "options": [
      "Alexander Fleming",
      "Louis Pasteur",
      "Robert Koch",
      "Edward Jenner"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-462",
    "question": "What is the chemical symbol for iron?",
    "options": [
      "Fe",
      "Ir",
      "In",
      "F"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-463",
    "question": "Which is the largest planet in the solar system?",
    "options": [
      "Saturn",
      "Jupiter",
      "Neptune",
      "Uranus"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-464",
    "question": "What is traditionally recognized as the national sport of Pakistan?",
    "options": [
      "Cricket",
      "Field hockey",
      "Football",
      "Squash"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-465",
    "question": "In which year did Pakistan gain independence?",
    "options": [
      "1945",
      "1946",
      "1947",
      "1948"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-466",
    "question": "What is the capital of Germany?",
    "options": [
      "Munich",
      "Berlin",
      "Hamburg",
      "Frankfurt"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-467",
    "question": "Which is the deepest ocean?",
    "options": [
      "Atlantic",
      "Indian",
      "Pacific",
      "Arctic"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-468",
    "question": "What is the chemical symbol for silver?",
    "options": [
      "Ag",
      "Au",
      "Si",
      "Sr"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-469",
    "question": "Who was the first Prime Minister of Pakistan?",
    "options": [
      "Liaquat Ali Khan",
      "Khawaja Nazimuddin",
      "Muhammad Ali Bogra",
      "Chaudhry Muhammad Ali"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-470",
    "question": "Which is the largest lake in the world by surface area?",
    "options": [
      "Lake Superior",
      "Caspian Sea",
      "Lake Victoria",
      "Lake Baikal"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-471",
    "question": "Choose the synonym of “meticulous”.",
    "options": [
      "Careless",
      "Careful",
      "Hasty",
      "Rough"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-472",
    "question": "Choose the antonym of “transparent”.",
    "options": [
      "Clear",
      "Opaque",
      "Visible",
      "Bright"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-473",
    "question": "Complete the sentence: “Hardly had I reached the station ___ the train left.”",
    "options": [
      "than",
      "when",
      "then",
      "that"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-474",
    "question": "Complete the sentence: “No sooner had he arrived ___ he was asked to leave.”",
    "options": [
      "than",
      "when",
      "then",
      "that"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-475",
    "question": "What does the idiom “To let the cat out of the bag” mean?",
    "options": [
      "To reveal a secret",
      "To free a cat",
      "To hide something",
      "To buy a cat"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-476",
    "question": "What does the idiom “A blessing in disguise” mean?",
    "options": [
      "A hidden benefit",
      "A curse",
      "A disguise",
      "A blessing"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-477",
    "question": "Choose the synonym of “diligent”.",
    "options": [
      "Lazy",
      "Hardworking",
      "Idle",
      "Slow"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-478",
    "question": "What is the antonym of “scarce”?",
    "options": [
      "Rare",
      "Abundant",
      "Limited",
      "Few"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-479",
    "question": "Choose the grammatically correct sentence.",
    "options": [
      "The news are good.",
      "The news is good.",
      "The news were good.",
      "The news have good."
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-480",
    "question": "Choose the grammatically correct sentence.",
    "options": [
      "Mathematics are my favorite subject.",
      "Mathematics is my favorite subject.",
      "Mathematics were my favorite subject.",
      "Mathematics have my favorite subject."
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-481",
    "question": "Choose the synonym of “candid”.",
    "options": [
      "Honest",
      "Dishonest",
      "Secretive",
      "Shy"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-482",
    "question": "What is the antonym of “benevolent”?",
    "options": [
      "Kind",
      "Malevolent",
      "Generous",
      "Helpful"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-483",
    "question": "Choose the correct word: “The ___ of the story is that honesty matters.”",
    "options": [
      "moral",
      "morale",
      "morral",
      "morals"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-484",
    "question": "Choose the correct word: “The team’s ___ remained high after the victory.”",
    "options": [
      "moral",
      "morale",
      "moralize",
      "morals"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-485",
    "question": "What does “Text Completion” generally require?",
    "options": [
      "Filling in the blanks",
      "Writing an essay",
      "Reading aloud",
      "Translating"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-486",
    "question": "What does “Sentence Equivalence” test?",
    "options": [
      "Selecting two choices that produce sentences with similar meanings",
      "Finding antonyms",
      "Writing sentences",
      "Translating sentences"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-487",
    "question": "Choose the synonym of “obsolete”.",
    "options": [
      "Modern",
      "Outdated",
      "New",
      "Fresh"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-488",
    "question": "Choose the antonym of “expand”.",
    "options": [
      "Grow",
      "Contract",
      "Increase",
      "Enlarge"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-489",
    "question": "Complete the sentence: “Neither of the boys ___ present.”",
    "options": [
      "were",
      "was",
      "are",
      "have"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-490",
    "question": "Complete the sentence: “Each of the students ___ a book.”",
    "options": [
      "have",
      "has",
      "are",
      "were"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-491",
    "question": "Choose the grammatically correct sentence.",
    "options": [
      "I have visited Paris last year.",
      "I visited Paris last year.",
      "I had visited Paris last year.",
      "I visit Paris last year."
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-492",
    "question": "Choose the grammatically correct sentence.",
    "options": [
      "She suggested me to go.",
      "She suggested that I should go.",
      "She suggested me go.",
      "She suggested I go."
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-493",
    "question": "Choose the synonym of “vivid”.",
    "options": [
      "Dull",
      "Bright",
      "Dark",
      "Faint"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-494",
    "question": "What is the antonym of “optimistic”?",
    "options": [
      "Hopeful",
      "Pessimistic",
      "Positive",
      "Confident"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-495",
    "question": "Choose the correct spelling.",
    "options": [
      "Occasion",
      "Ocasion",
      "Occassion",
      "Ocation"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-496",
    "question": "Choose the correct spelling.",
    "options": [
      "Recieve",
      "Receive",
      "Receeve",
      "Receve"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-497",
    "question": "Choose the synonym of “rapid”.",
    "options": [
      "Slow",
      "Fast",
      "Steady",
      "Late"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-498",
    "question": "What is the antonym of “difficult”?",
    "options": [
      "Hard",
      "Easy",
      "Tough",
      "Complex"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-499",
    "question": "What is the antonym of “generous”?",
    "options": [
      "Kind",
      "Miserly",
      "Giving",
      "Helpful"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-500",
    "question": "Complete the sentence: “If I ___ rich, I would travel the world.”",
    "options": [
      "am",
      "was",
      "were",
      "be"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-501",
    "question": "In which cave did Prophet Muhammad (PBUH) receive the first revelation?",
    "options": [
      "Cave of Thawr",
      "Cave of Hira",
      "Cave of Uhud",
      "Cave of Safa"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-502",
    "question": "Which were the first verses revealed to Prophet Muhammad (PBUH)?",
    "options": [
      "The opening verses of Surah Al-Alaq",
      "The opening verses of Surah Al-Fatiha",
      "The last verses of Surah Al-Baqarah",
      "Surah Al-Ikhlas"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-503",
    "question": "In which year did the Hijrah from Makkah to Madinah take place?",
    "options": [
      "610 CE",
      "622 CE",
      "630 CE",
      "632 CE"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-504",
    "question": "Who was the first wife of Prophet Muhammad (PBUH)?",
    "options": [
      "Hazrat Ayesha (RA)",
      "Hazrat Hafsa (RA)",
      "Hazrat Khadijah (RA)",
      "Hazrat Zainab (RA)"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-505",
    "question": "Who was the first person to embrace Islam among women?",
    "options": [
      "Hazrat Fatimah (RA)",
      "Hazrat Khadijah (RA)",
      "Hazrat Ayesha (RA)",
      "Hazrat Umm Salamah (RA)"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-506",
    "question": "Who was the first Mu'adhin (caller to prayer) in Islam?",
    "options": [
      "Hazrat Bilal ibn Rabah (RA)",
      "Hazrat Salman al-Farsi (RA)",
      "Hazrat Abu Hurairah (RA)",
      "Hazrat Zaid ibn Harithah (RA)"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-507",
    "question": "How many Juz (parts) are there in the Quran?",
    "options": [
      "20",
      "25",
      "30",
      "40"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-508",
    "question": "How many prophets are mentioned by name in the Quran?",
    "options": [
      "20",
      "25",
      "30",
      "40"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-509",
    "question": "Which Surah does not begin with Bismillah?",
    "options": [
      "Surah Al-Anfal",
      "Surah At-Tawbah",
      "Surah Yunus",
      "Surah Hud"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-510",
    "question": "Which Surah contains Bismillah twice?",
    "options": [
      "Surah An-Naml",
      "Surah Al-Kahf",
      "Surah Maryam",
      "Surah Al-Mulk"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-511",
    "question": "Which is the shortest Surah in the Quran by number of verses?",
    "options": [
      "Surah Al-Kawthar",
      "Surah Al-Asr",
      "Surah Al-Ikhlas",
      "Surah Al-Falaq"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-512",
    "question": "Which verse is widely known as Ayat al-Kursi?",
    "options": [
      "Surah Al-Baqarah, verse 255",
      "Surah Al-Fatiha, verse 1",
      "Surah Al-Ikhlas, verse 2",
      "Surah An-Nas, verse 6"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-513",
    "question": "In which Islamic year was fasting in Ramadan made obligatory?",
    "options": [
      "1 AH",
      "2 AH",
      "5 AH",
      "8 AH"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-514",
    "question": "In which Islamic month is Eid al-Fitr celebrated?",
    "options": [
      "Ramadan",
      "Shawwal",
      "Dhul Hijjah",
      "Muharram"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-515",
    "question": "On which date of Dhul Hijjah is Eid al-Adha celebrated?",
    "options": [
      "1st",
      "8th",
      "9th",
      "10th"
    ],
    "answerIndex": 3
  },
  {
    "id": "nccia-516",
    "question": "What is the name of the special congregational prayer held on Friday?",
    "options": [
      "Salat al-Istisqa",
      "Salat al-Janazah",
      "Salat al-Jumu'ah",
      "Salat al-Tarawih"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-517",
    "question": "What is the ritual walk between Safa and Marwah during Hajj or Umrah called?",
    "options": [
      "Tawaf",
      "Sa'i",
      "Wuquf",
      "Rami"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-518",
    "question": "How many circuits are performed during Tawaf around the Kaaba?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-519",
    "question": "At which plain do pilgrims perform the central standing rite of Hajj on the 9th of Dhul Hijjah?",
    "options": [
      "Mina",
      "Muzdalifah",
      "Arafat",
      "Safa"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-520",
    "question": "What is the name of the well associated with Prophet Ismail (AS) near the Kaaba?",
    "options": [
      "Zamzam",
      "Salsabil",
      "Kawthar",
      "Tasnim"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-521",
    "question": "Which battle was the first major battle fought by the Muslims?",
    "options": [
      "Battle of Uhud",
      "Battle of Badr",
      "Battle of Khandaq",
      "Battle of Hunayn"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-522",
    "question": "In which Islamic year did the Battle of Uhud take place?",
    "options": [
      "2 AH",
      "3 AH",
      "5 AH",
      "8 AH"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-523",
    "question": "What was the treaty signed between the Muslims and Quraysh in 6 AH called?",
    "options": [
      "Treaty of Hudaybiyyah",
      "Treaty of Aqabah",
      "Treaty of Taif",
      "Treaty of Madinah"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-524",
    "question": "In which Islamic year did the Conquest of Makkah take place?",
    "options": [
      "5 AH",
      "6 AH",
      "8 AH",
      "10 AH"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-525",
    "question": "Which companion accompanied Prophet Muhammad (PBUH) during the migration to Madinah?",
    "options": [
      "Hazrat Umar (RA)",
      "Hazrat Abu Bakr (RA)",
      "Hazrat Ali (RA)",
      "Hazrat Uthman (RA)"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-526",
    "question": "What is the term for the prescribed purification before Salah using water?",
    "options": [
      "Tayammum",
      "Wudu",
      "Ihram",
      "Sa'i"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-527",
    "question": "What is Tayammum?",
    "options": [
      "A dry purification using clean earth or dust when its conditions apply",
      "A type of fasting",
      "A pilgrimage ritual",
      "A charity payment"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-528",
    "question": "What is the obligatory charity given by eligible Muslims called?",
    "options": [
      "Sadaqah al-Fitr",
      "Zakat",
      "Fidyah",
      "Kaffarah"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-529",
    "question": "What is the name of the sermon delivered before the Friday congregational prayer?",
    "options": [
      "Khutbah",
      "Adhan",
      "Iqamah",
      "Tasbih"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-530",
    "question": "Which angel is traditionally associated with blowing the trumpet on the Day of Judgment?",
    "options": [
      "Jibrail (AS)",
      "Mikail (AS)",
      "Israfil (AS)",
      "Malik (AS)"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-531",
    "question": "Which Microsoft Word feature checks spelling and grammar in a document?",
    "options": [
      "Mail Merge",
      "Editor",
      "WordArt",
      "Track Changes"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-532",
    "question": "Which keyboard shortcut is commonly used to save a document in MS Word?",
    "options": [
      "Ctrl + P",
      "Ctrl + S",
      "Ctrl + X",
      "Ctrl + N"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-533",
    "question": "Which MS Word feature is used to create personalized letters for many recipients?",
    "options": [
      "Mail Merge",
      "AutoCorrect",
      "Find and Replace",
      "WordArt"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-534",
    "question": "What is the default file extension for a modern Microsoft Word document?",
    "options": [
      ".xlsx",
      ".pptx",
      ".docx",
      ".accdb"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-535",
    "question": "Which tab in MS Word contains options for page margins and orientation?",
    "options": [
      "Home",
      "Layout",
      "Review",
      "View"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-536",
    "question": "Which keyboard shortcut makes selected text bold in MS Office applications?",
    "options": [
      "Ctrl + B",
      "Ctrl + I",
      "Ctrl + U",
      "Ctrl + L"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-537",
    "question": "In MS Excel, a formula usually begins with which symbol?",
    "options": [
      "#",
      "@",
      "=",
      "&"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-538",
    "question": "What is the intersection of a row and a column in an Excel worksheet called?",
    "options": [
      "Workbook",
      "Cell",
      "Range",
      "Sheet"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-539",
    "question": "Which Excel function adds a range of numbers?",
    "options": [
      "COUNT",
      "AVERAGE",
      "SUM",
      "MAX"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-540",
    "question": "Which Excel function calculates the arithmetic mean?",
    "options": [
      "MIN",
      "AVERAGE",
      "SUM",
      "IF"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-541",
    "question": "Which symbol is used in an Excel cell reference to make a row or column absolute?",
    "options": [
      "%",
      "$",
      "&",
      "!"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-542",
    "question": "What is the file extension of a modern Microsoft Excel workbook?",
    "options": [
      ".docx",
      ".pptx",
      ".xlsx",
      ".txt"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-543",
    "question": "Which Excel feature arranges data in ascending or descending order?",
    "options": [
      "Filter",
      "Sort",
      "Freeze Panes",
      "Wrap Text"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-544",
    "question": "Which chart is commonly used to show parts of a whole in Excel?",
    "options": [
      "Pie chart",
      "Scatter chart",
      "Line chart",
      "Stock chart"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-545",
    "question": "In Microsoft PowerPoint, what is a single page of a presentation called?",
    "options": [
      "Worksheet",
      "Slide",
      "Document",
      "Record"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-546",
    "question": "Which PowerPoint view displays thumbnails of all slides for easy rearrangement?",
    "options": [
      "Slide Sorter",
      "Reading View",
      "Notes Page",
      "Outline View"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-547",
    "question": "Which key starts a PowerPoint slide show from the beginning?",
    "options": [
      "F1",
      "F5",
      "F7",
      "F12"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-548",
    "question": "What is the default file extension for a modern PowerPoint presentation?",
    "options": [
      ".pptx",
      ".docx",
      ".xlsx",
      ".pub"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-549",
    "question": "Which PowerPoint feature controls the visual effect when moving from one slide to another?",
    "options": [
      "Animation",
      "Transition",
      "Theme",
      "Layout"
    ],
    "answerIndex": 1
  },
  {
    "id": "nccia-550",
    "question": "Which Microsoft Office application is primarily used to manage relational databases?",
    "options": [
      "Microsoft Word",
      "Microsoft Excel",
      "Microsoft Access",
      "Microsoft PowerPoint"
    ],
    "answerIndex": 2
  },
  {
    "id": "nccia-551",
    "question": "Which Microsoft Outlook feature is used to organize scheduled meetings and appointments?",
    "options": [
      "Calendar",
      "Inbox",
      "Drafts",
      "Contacts"
    ],
    "answerIndex": 0
  },
  {
    "id": "nccia-552",
    "question": "Which keyboard shortcut is commonly used to copy selected text or an object in MS Office?",
    "options": [
      "Ctrl + V",
      "Ctrl + Z",
      "Ctrl + C",
      "Ctrl + A"
    ],
    "answerIndex": 2
  }
];
