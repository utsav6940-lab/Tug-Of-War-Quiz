const houses = [
  { id: "blue", name: "Blue", color: "#2563eb", chant: "Steady minds, strong pull" },
  { id: "red", name: "Red", color: "#dc2626", chant: "Fast answers, fierce pull" },
  { id: "green", name: "Green", color: "#16a34a", chant: "Sharp thinking, calm power" },
  { id: "yellow", name: "Yellow", color: "#eab308", chant: "Bright ideas, bold moves" }
];

const subjects = ["Mixed", "Maths", "Computer", "GK"];
const targetPulls = 5;
const app = document.getElementById("app");

const state = {
  screen: "setup",
  level: 1,
  subject: "Mixed",
  tournament: null,
  activeMatch: null,
  questionQueue: [],
  questionIndex: { left: 0, right: 1 },
  answers: emptyAnswers(),
  scores: { left: 0, right: 0 },
  message: "Tap an option to answer instantly.",
  winner: null
};

const questions = buildQuestionBank();

function emptyAnswers() {
  return {
    left: { selected: null, submitted: false, correct: null },
    right: { selected: null, submitted: false, correct: null }
  };
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function makeQuestion(level, subject, topic, prompt, answer, distractors) {
  const safeAnswer = String(answer);
  const safeDistractors = distractors.map(String).filter((item) => item !== safeAnswer).slice(0, 3);

  return {
    level,
    subject,
    topic,
    type: "mcq",
    prompt,
    answer: safeAnswer,
    options: shuffle([safeAnswer, ...safeDistractors])
  };
}

function numberOptions(answer, spread = 4) {
  const values = new Set([answer]);
  let step = 1;

  while (values.size < 4) {
    values.add(Math.max(0, answer + step * spread));
    if (values.size < 4) values.add(Math.max(0, answer - step * spread));
    step += 1;
  }

  return [...values].filter((value) => value !== answer).slice(0, 3);
}

function buildQuestionBank() {
  return [1, 2, 3].flatMap((level) => [
    ...buildMathQuestions(level),
    ...buildComputerQuestions(level),
    ...buildGkQuestions(level)
  ]);
}

function buildMathQuestions(level) {
  const list = [];

  if (level === 1) {
    for (let i = 0; i < 10; i += 1) {
      const a = 12 + i * 2;
      const b = 5 + (i % 6);
      list.push(makeQuestion(1, "Maths", "Addition", `What is ${a} + ${b}?`, a + b, numberOptions(a + b, 2)));
    }
    for (let i = 0; i < 9; i += 1) {
      const answer = 8 + i;
      const b = 4 + (i % 5);
      list.push(makeQuestion(1, "Maths", "Subtraction", `What is ${answer + b} - ${b}?`, answer, numberOptions(answer, 2)));
    }
    for (let i = 0; i < 8; i += 1) {
      const a = 2 + (i % 4);
      const b = 3 + i;
      list.push(makeQuestion(1, "Maths", "Multiplication", `What is ${a} x ${b}?`, a * b, numberOptions(a * b, a)));
    }
    for (let i = 0; i < 8; i += 1) {
      const answer = 3 + i;
      const divisor = 2 + (i % 4);
      list.push(makeQuestion(1, "Maths", "Division", `What is ${answer * divisor} divided by ${divisor}?`, answer, numberOptions(answer, 1)));
    }
  }

  if (level === 2) {
    for (let i = 0; i < 9; i += 1) {
      const a = 42 + i * 7;
      const b = 18 + i * 3;
      list.push(makeQuestion(2, "Maths", "Addition", `What is ${a} + ${b}?`, a + b, numberOptions(a + b, 5)));
    }
    for (let i = 0; i < 9; i += 1) {
      const answer = 35 + i * 4;
      const b = 12 + i * 2;
      list.push(makeQuestion(2, "Maths", "Subtraction", `What is ${answer + b} - ${b}?`, answer, numberOptions(answer, 4)));
    }
    for (let i = 0; i < 9; i += 1) {
      const a = 5 + (i % 6);
      const b = 6 + i;
      list.push(makeQuestion(2, "Maths", "Multiplication", `What is ${a} x ${b}?`, a * b, numberOptions(a * b, a)));
    }
    for (let i = 0; i < 8; i += 1) {
      const answer = 6 + i;
      const divisor = 4 + (i % 5);
      list.push(makeQuestion(2, "Maths", "Division", `What is ${answer * divisor} divided by ${divisor}?`, answer, numberOptions(answer, 2)));
    }
  }

  if (level === 3) {
    for (let i = 0; i < 9; i += 1) {
      const a = 85 + i * 8;
      const b = 34 + i * 5;
      list.push(makeQuestion(3, "Maths", "Addition", `What is ${a} + ${b}?`, a + b, numberOptions(a + b, 7)));
    }
    for (let i = 0; i < 9; i += 1) {
      const answer = 64 + i * 6;
      const b = 25 + i * 3;
      list.push(makeQuestion(3, "Maths", "Subtraction", `What is ${answer + b} - ${b}?`, answer, numberOptions(answer, 6)));
    }
    for (let i = 0; i < 9; i += 1) {
      const a = 8 + (i % 6);
      const b = 7 + i;
      list.push(makeQuestion(3, "Maths", "Multiplication", `What is ${a} x ${b}?`, a * b, numberOptions(a * b, a)));
    }
    for (let i = 0; i < 8; i += 1) {
      const answer = 8 + i;
      const divisor = 5 + (i % 6);
      list.push(makeQuestion(3, "Maths", "Division", `What is ${answer * divisor} divided by ${divisor}?`, answer, numberOptions(answer, 2)));
    }
  }

  return list.slice(0, 35);
}

function buildComputerQuestions(level) {
  const levelOne = [
    ["Input devices", "Which one is an input device?", "Keyboard", ["Monitor", "Speaker", "Printer"]],
    ["Input devices", "Which device is used to click?", "Mouse", ["Monitor", "Printer", "Speaker"]],
    ["Input devices", "Which device records voice?", "Microphone", ["Monitor", "Printer", "Projector"]],
    ["Input devices", "Which device scans paper?", "Scanner", ["Speaker", "Monitor", "Printer"]],
    ["Input devices", "Which device captures video?", "Webcam", ["Printer", "Speaker", "Projector"]],
    ["Output devices", "Which one is an output device?", "Monitor", ["Keyboard", "Mouse", "Scanner"]],
    ["Output devices", "Which device prints on paper?", "Printer", ["Mouse", "Keyboard", "Microphone"]],
    ["Output devices", "Which device gives sound output?", "Speaker", ["Keyboard", "Mouse", "Scanner"]],
    ["Output devices", "Which device shows a large screen image?", "Projector", ["Mouse", "Keyboard", "Scanner"]],
    ["Output devices", "Which device shows text and pictures?", "Monitor", ["Mouse", "Keyboard", "Microphone"]],
    ["Hardware/software", "Which one can you touch?", "Keyboard", ["Paint", "Browser", "Calculator"]],
    ["Hardware/software", "Which one is software?", "MS Paint", ["Mouse", "Printer", "Monitor"]],
    ["Hardware/software", "Which part is called the brain of the computer?", "CPU", ["Mouse", "Printer", "Speaker"]],
    ["Hardware/software", "Which one stores files?", "Hard disk", ["Speaker", "Monitor", "Keyboard"]],
    ["Hardware/software", "Which one is an app?", "Calculator", ["Mouse", "Keyboard", "Printer"]],
    ["Internet", "What connects many computers around the world?", "Internet", ["Printer", "Mouse", "Speaker"]],
    ["Internet", "Which app opens websites?", "Web browser", ["Paint", "Calculator", "Notepad"]],
    ["Internet", "Which one is used to search online?", "Search engine", ["Keyboard", "Speaker", "Printer"]],
    ["Internet", "What should you keep secret online?", "Password", ["Favorite color", "Class name", "School subject"]],
    ["Internet", "Which symbol is used in email addresses?", "@", ["#", "$", "&"]],
    ["Full forms", "What does PC stand for?", "Personal Computer", ["Power Cable", "Print Copy", "Program Card"]],
    ["Full forms", "What does CPU stand for?", "Central Processing Unit", ["Computer Power Unit", "Central Program User", "Control Print Unit"]],
    ["Full forms", "What does USB stand for?", "Universal Serial Bus", ["United System Box", "User Sound Button", "Universal Screen Board"]],
    ["Full forms", "What does WWW stand for?", "World Wide Web", ["World Web Window", "Wide World Wire", "Web World Word"]],
    ["Full forms", "What does AI stand for?", "Artificial Intelligence", ["Automatic Internet", "Active Input", "Advanced Ink"]],
    ["AI basics", "Which one can be an AI helper?", "Chatbot", ["Printer", "Mouse pad", "Desk"]],
    ["AI basics", "AI can help computers recognize:", "Patterns", ["Chairs", "Chalk dust", "Electric wire only"]],
    ["AI basics", "Which one can use AI?", "Voice assistant", ["Pencil", "Desk", "Duster"]],
    ["AI basics", "AI means computers can act somewhat like:", "Human thinking", ["Paper", "Ink", "Chalk"]],
    ["AI basics", "Which is a smart use of AI?", "Ask and check answers", ["Share password", "Copy without reading", "Ignore teacher"]],
    ["Hardware/software", "Which one is hardware?", "Monitor", ["Windows", "Paint", "Game app"]],
    ["Hardware/software", "Which program opens websites?", "Web browser", ["Mouse", "Keyboard", "CPU"]],
    ["Internet", "What is a website address called?", "URL", ["CPU", "RAM", "USB"]],
    ["Input devices", "Which device can be used for games?", "Joystick", ["Printer", "Speaker", "Projector"]],
    ["Output devices", "Which device gives music output?", "Headphones", ["Scanner", "Mouse", "Keyboard"]]
  ];

  const levelTwo = [
    ["Input devices", "Which device is used to type letters?", "Keyboard", ["Speaker", "Monitor", "Printer"]],
    ["Input devices", "Which device captures your photo?", "Webcam", ["Printer", "Speaker", "Projector"]],
    ["Input devices", "Which device is used to select items on screen?", "Mouse", ["Monitor", "Speaker", "Printer"]],
    ["Input devices", "Which device reads barcodes?", "Barcode reader", ["Projector", "Speaker", "Monitor"]],
    ["Input devices", "Which device records sound?", "Microphone", ["Printer", "Monitor", "Plotter"]],
    ["Output devices", "Which one shows output?", "Monitor", ["Mouse", "Keyboard", "Scanner"]],
    ["Output devices", "Which one gives printed output?", "Printer", ["Mouse", "Keyboard", "Microphone"]],
    ["Output devices", "Which one gives audio output?", "Speaker", ["Scanner", "Mouse", "Keyboard"]],
    ["Output devices", "Which one is used in classrooms for big display?", "Projector", ["Mouse", "CPU", "Scanner"]],
    ["Output devices", "Which one can print drawings on large paper?", "Plotter", ["Keyboard", "Mouse", "Microphone"]],
    ["Hardware/software", "Which memory is temporary?", "RAM", ["Hard disk", "Printer", "Mouse"]],
    ["Hardware/software", "Which one is permanent storage?", "Hard disk", ["RAM", "Speaker", "Monitor"]],
    ["Hardware/software", "Which one is system software?", "Windows", ["Keyboard", "Mouse", "Printer"]],
    ["Hardware/software", "Which software protects from viruses?", "Antivirus", ["Speaker", "Scanner", "Monitor"]],
    ["Hardware/software", "Which software helps write documents?", "Word processor", ["Mouse", "Printer", "Webcam"]],
    ["Internet", "Which one is a web browser?", "Chrome", ["Paint", "Calculator", "WordPad"]],
    ["Internet", "What is downloading?", "Receiving a file from Internet", ["Printing a file", "Typing text", "Deleting a folder"]],
    ["Internet", "What is uploading?", "Sending a file to Internet", ["Turning off Wi-Fi", "Opening Paint", "Changing volume"]],
    ["Internet", "Which network is usually inside a school lab?", "LAN", ["CPU", "ROM", "PDF"]],
    ["Internet", "Which website address starts securely?", "https://", ["cpu://", "ram://", "paint://"]],
    ["Full forms", "What does RAM stand for?", "Random Access Memory", ["Read Access Machine", "Run Active Memory", "Random App Monitor"]],
    ["Full forms", "What does ROM stand for?", "Read Only Memory", ["Run Only Machine", "Random Output Memory", "Read Open Monitor"]],
    ["Full forms", "What does URL stand for?", "Uniform Resource Locator", ["Universal Record List", "User Resource Line", "Uniform RAM Link"]],
    ["Full forms", "What does PDF stand for?", "Portable Document Format", ["Print Data File", "Personal Digital Form", "Program Display Format"]],
    ["Full forms", "What does LAN stand for?", "Local Area Network", ["Large Access Number", "Local App Name", "Linked Audio Network"]],
    ["AI basics", "Which one is an example of AI?", "Chatbot", ["Keyboard", "Printer", "Monitor stand"]],
    ["AI basics", "AI can help translate:", "Languages", ["Tables", "Chairs", "Dusters"]],
    ["AI basics", "AI can recommend videos using:", "Patterns", ["Chalk", "Wire color", "Desk size"]],
    ["AI basics", "AI can make mistakes, so we should:", "Check answers", ["Trust always", "Share passwords", "Never read"]],
    ["AI basics", "Face unlock can use:", "AI", ["Printer ink", "Speaker wire", "Keyboard cover"]],
    ["Internet", "Which one should be strong?", "Password", ["Wallpaper", "Mouse pad", "Folder color"]],
    ["Hardware/software", "Which one is an operating system?", "Windows", ["Keyboard", "Mouse", "Projector"]],
    ["Output devices", "Which output device is worn on ears?", "Headphones", ["Mouse", "Scanner", "Keyboard"]],
    ["Input devices", "Which input device can work by touch?", "Touch screen", ["Printer", "Speaker", "Projector"]],
    ["Internet", "What helps find information online?", "Search engine", ["Paint brush", "Speaker", "Mouse wire"]]
  ];

  const levelThree = [
    ["Hardware/software", "Which part performs calculations?", "CPU", ["Monitor", "Speaker", "Keyboard"]],
    ["Hardware/software", "Which memory is cleared when power is off?", "RAM", ["ROM", "SSD", "Hard disk"]],
    ["Hardware/software", "Which one stores data for a long time?", "SSD", ["RAM", "Cache", "Register"]],
    ["Hardware/software", "Which one is application software?", "Web browser", ["CPU", "RAM", "Mouse"]],
    ["Hardware/software", "Which one controls computer hardware?", "Operating system", ["Printer", "Keyboard", "Speaker"]],
    ["Input devices", "Which device captures printed text as digital image?", "Scanner", ["Printer", "Speaker", "Monitor"]],
    ["Input devices", "Which device records voice?", "Microphone", ["Projector", "Printer", "Speaker"]],
    ["Input devices", "Which device can read product codes?", "Barcode reader", ["Plotter", "Speaker", "Monitor"]],
    ["Input devices", "Which device is often used for video calls?", "Webcam", ["Printer", "Projector", "Speaker"]],
    ["Input devices", "Which device is used to point and click?", "Mouse", ["Printer", "Speaker", "Monitor"]],
    ["Output devices", "Which device creates hard copy?", "Printer", ["Mouse", "Keyboard", "Scanner"]],
    ["Output devices", "Which device gives sound output?", "Speaker", ["Keyboard", "Mouse", "Scanner"]],
    ["Output devices", "Which device shows images on a wall?", "Projector", ["Scanner", "Keyboard", "Mouse"]],
    ["Output devices", "Which device shows visual output?", "Monitor", ["Mouse", "Keyboard", "Microphone"]],
    ["Output devices", "Which output device can print large maps?", "Plotter", ["Webcam", "Mouse", "Keyboard"]],
    ["Internet", "What does HTTPS help provide?", "Secure communication", ["More keyboard speed", "More screen size", "More sound"]],
    ["Internet", "What is an IP address used for?", "Identifying a device on a network", ["Changing wallpaper", "Printing images", "Typing letters"]],
    ["Internet", "Which one is unsafe online?", "Sharing passwords", ["Logging out", "Using HTTPS", "Asking a teacher"]],
    ["Internet", "What does a search engine do?", "Finds information online", ["Controls brightness", "Prints paper", "Records sound"]],
    ["Internet", "What is a URL?", "Address of a web page", ["Type of keyboard", "Sound device", "Drawing tool"]],
    ["Full forms", "What does HTML stand for?", "HyperText Markup Language", ["High Text Machine Link", "Home Tool Main List", "Hyper Transfer Machine Language"]],
    ["Full forms", "What does HTTP stand for?", "HyperText Transfer Protocol", ["High Text Typing Program", "Home Tool Transfer Page", "Hyper Tool Text Process"]],
    ["Full forms", "What does IP stand for?", "Internet Protocol", ["Internal Program", "Input Printer", "Internet Printer"]],
    ["Full forms", "What does ICT stand for?", "Information and Communication Technology", ["Internet Computer Tool", "Input Control Type", "Information Cable Transfer"]],
    ["Full forms", "What does GPS stand for?", "Global Positioning System", ["General Program Software", "Global Printer Service", "Graphical Paint System"]],
    ["AI basics", "AI learns patterns from:", "Data", ["Chalk", "Desk", "Duster"]],
    ["AI basics", "Which task can AI help with?", "Recognizing pictures", ["Sharpening pencils", "Cleaning board", "Opening windows"]],
    ["AI basics", "Which is a responsible use of AI?", "Check important answers", ["Copy without reading", "Share password", "Believe everything"]],
    ["AI basics", "A chatbot is designed to:", "Have text conversations", ["Print papers", "Clean keyboards", "Store electricity"]],
    ["AI basics", "Voice assistants can use:", "AI", ["Only paper", "Only chalk", "Only dusters"]],
    ["Internet", "Which one is needed to join Wi-Fi safely?", "Password", ["Printer ink", "Mouse pad", "Font color"]],
    ["Hardware/software", "Which one is software?", "Antivirus", ["Monitor", "Keyboard", "Printer"]],
    ["Internet", "What is uploading?", "Sending files to Internet", ["Deleting text", "Printing notes", "Changing sound"]],
    ["Internet", "What is downloading?", "Receiving files from Internet", ["Typing letters", "Scanning paper", "Moving mouse"]],
    ["Full forms", "What does USB stand for?", "Universal Serial Bus", ["User System Box", "United Screen Board", "Universal Software Button"]]
  ];

  return (level === 1 ? levelOne : level === 2 ? levelTwo : levelThree).map(([topic, prompt, answer, distractors]) =>
    makeQuestion(level, "Computer", topic, prompt, answer, distractors)
  );
}

function buildGkQuestions(level) {
  const levelOne = [
    ["Nepal", "What is the capital city of Nepal?", "Kathmandu", ["Pokhara", "Biratnagar", "Lalitpur"]],
    ["Nepal", "Which is the national flag shape of Nepal?", "Two triangles", ["Rectangle", "Circle", "Square"]],
    ["Nepal", "Which mountain is the highest in the world?", "Mount Everest", ["Annapurna", "Machhapuchhre", "Dhaulagiri"]],
    ["Nepal", "What is the national color seen in Nepal's flag?", "Crimson red", ["Purple", "Orange", "Brown"]],
    ["Nepal", "Which animal is Nepal's national animal?", "Cow", ["Tiger", "Yak", "Horse"]],
    ["Nepal", "Which bird is Nepal's national bird?", "Danphe", ["Crow", "Pigeon", "Eagle"]],
    ["Nepal", "Which flower is Nepal's national flower?", "Rhododendron", ["Rose", "Lotus", "Sunflower"]],
    ["Nepal", "Which language is the official language of Nepal?", "Nepali", ["Hindi", "English", "French"]],
    ["Nepal", "Which city is famous for Phewa Lake?", "Pokhara", ["Dharan", "Janakpur", "Butwal"]],
    ["Nepal", "Which temple is in Kathmandu and is famous for Lord Shiva?", "Pashupatinath", ["Muktinath", "Manakamana", "Bindabasini"]],
    ["Geography", "Which planet do we live on?", "Earth", ["Mars", "Jupiter", "Venus"]],
    ["Geography", "What do we call a large body of water?", "Ocean", ["Hill", "Road", "Forest"]],
    ["Geography", "What rises in the east?", "Sun", ["Moon", "Star", "Cloud"]],
    ["Geography", "Which direction is opposite of north?", "South", ["East", "West", "Up"]],
    ["Geography", "What do we use to see places on paper?", "Map", ["Spoon", "Chair", "Clock"]],
    ["Science", "Which organ helps us see?", "Eyes", ["Ears", "Hands", "Feet"]],
    ["Science", "Which organ helps us hear?", "Ears", ["Eyes", "Nose", "Hands"]],
    ["Science", "What do plants need to grow?", "Water", ["Plastic", "Smoke", "Stone only"]],
    ["Science", "Which gas do humans breathe in?", "Oxygen", ["Smoke", "Dust", "Steam"]],
    ["Science", "Which animal gives us milk?", "Cow", ["Crow", "Tiger", "Snake"]],
    ["Community", "Who teaches students in school?", "Teacher", ["Pilot", "Farmer", "Driver"]],
    ["Community", "Who treats sick people?", "Doctor", ["Carpenter", "Tailor", "Painter"]],
    ["Community", "Who grows crops?", "Farmer", ["Doctor", "Pilot", "Police"]],
    ["Community", "Who controls traffic?", "Traffic police", ["Chef", "Nurse", "Singer"]],
    ["Community", "Where do students study?", "School", ["Hospital", "Airport", "Market"]],
    ["Sports", "How many players are there in one football team on the field?", "11", ["5", "7", "15"]],
    ["Sports", "Which sport uses a bat and ball?", "Cricket", ["Football", "Swimming", "Running"]],
    ["Sports", "Which game is played with a shuttlecock?", "Badminton", ["Cricket", "Football", "Chess"]],
    ["Sports", "Which game is played on a board with kings and queens?", "Chess", ["Football", "Cricket", "Kabaddi"]],
    ["Sports", "What do players try to score in football?", "Goal", ["Run", "Wicket", "Checkmate"]],
    ["Culture", "Which festival is known as the festival of lights?", "Tihar", ["Holi", "Teej", "Maghe Sankranti"]],
    ["Culture", "Which festival is famous for tika and jamara?", "Dashain", ["Tihar", "Holi", "Buddha Jayanti"]],
    ["Culture", "Which festival uses many colors?", "Holi", ["Tihar", "Dashain", "Teej"]],
    ["Culture", "Which Nepali food is common with rice and lentil soup?", "Dal bhat", ["Pizza", "Burger", "Noodles only"]],
    ["Culture", "Which item is worn on the forehead during Dashain?", "Tika", ["Cap", "Gloves", "Shoes"]]
  ];

  const levelTwo = [
    ["Nepal", "Which province is Kathmandu in?", "Bagmati Province", ["Gandaki Province", "Koshi Province", "Lumbini Province"]],
    ["Nepal", "Which city is known as the birthplace of Lord Buddha?", "Lumbini", ["Pokhara", "Dharan", "Bhaktapur"]],
    ["Nepal", "Which lake is famous in Pokhara?", "Phewa Lake", ["Rara Lake", "Tilicho Lake", "Begnas Lake"]],
    ["Nepal", "Which lake is the largest lake of Nepal?", "Rara Lake", ["Phewa Lake", "Begnas Lake", "Gosaikunda"]],
    ["Nepal", "Which river is one of the major rivers of Nepal?", "Koshi", ["Nile", "Amazon", "Thames"]],
    ["Nepal", "Which mountain range is Nepal famous for?", "Himalayas", ["Andes", "Alps", "Rockies"]],
    ["Nepal", "Which place is famous for tea gardens in Nepal?", "Ilam", ["Janakpur", "Birgunj", "Nepalgunj"]],
    ["Nepal", "Which city is famous for Janaki Temple?", "Janakpur", ["Pokhara", "Dharan", "Butwal"]],
    ["Nepal", "Which place is famous for Muktinath Temple?", "Mustang", ["Jhapa", "Chitwan", "Kailali"]],
    ["Nepal", "Which national park is famous for one-horned rhinoceros?", "Chitwan National Park", ["Sagarmatha National Park", "Rara National Park", "Shivapuri National Park"]],
    ["Geography", "Which is the largest continent?", "Asia", ["Africa", "Europe", "Australia"]],
    ["Geography", "Which is the smallest continent?", "Australia", ["Asia", "Africa", "Europe"]],
    ["Geography", "Which ocean is the largest?", "Pacific Ocean", ["Indian Ocean", "Atlantic Ocean", "Arctic Ocean"]],
    ["Geography", "What do we call a drawing of Earth on a flat surface?", "Map", ["Globe", "Compass", "Scale"]],
    ["Geography", "What do we call half of Earth?", "Hemisphere", ["Island", "Valley", "River"]],
    ["Science", "What is the main source of heat and light for Earth?", "Sun", ["Moon", "Cloud", "Wind"]],
    ["Science", "How many legs does an insect usually have?", "6", ["4", "8", "10"]],
    ["Science", "Which part of a plant makes food?", "Leaves", ["Roots", "Stem", "Flower"]],
    ["Science", "Which sense organ is used to smell?", "Nose", ["Eyes", "Ears", "Skin"]],
    ["Science", "Water changes into ice when it is:", "Frozen", ["Heated", "Burned", "Mixed with sand"]],
    ["Community", "Who helps keep law and order?", "Police", ["Farmer", "Tailor", "Singer"]],
    ["Community", "Who flies an airplane?", "Pilot", ["Doctor", "Teacher", "Chef"]],
    ["Community", "Who cooks food in a restaurant?", "Chef", ["Driver", "Nurse", "Engineer"]],
    ["Community", "Who builds houses?", "Mason", ["Pilot", "Doctor", "Singer"]],
    ["Community", "Who delivers letters and parcels?", "Postman", ["Farmer", "Carpenter", "Painter"]],
    ["Sports", "Which country is famous for inventing cricket?", "England", ["Nepal", "Brazil", "Japan"]],
    ["Sports", "In cricket, what does a bowler try to hit?", "Wicket", ["Goalpost", "Net", "Basket"]],
    ["Sports", "Which sport uses a net and a volleyball?", "Volleyball", ["Chess", "Cricket", "Running"]],
    ["Sports", "Which sport is played with a racket?", "Badminton", ["Football", "Kabaddi", "Cricket"]],
    ["Sports", "Which game is Nepal's men's national cricket team known for?", "Cricket", ["Ice hockey", "Baseball", "Rugby"]],
    ["Culture", "Which festival honors brothers and sisters in Nepal?", "Bhai Tika", ["Holi", "Teej", "Dashain only"]],
    ["Culture", "Which festival is celebrated by women with songs and fasting?", "Teej", ["Tihar", "Holi", "Maghe Sankranti"]],
    ["Culture", "Which Nepali calendar month usually starts the new year?", "Baisakh", ["Kartik", "Magh", "Ashadh"]],
    ["Culture", "Which food is popular as a Nepali dumpling?", "Momo", ["Pasta", "Sushi", "Taco"]],
    ["Culture", "Which musical instrument is traditional in Nepal?", "Madal", ["Guitar only", "Piano only", "Trumpet only"]]
  ];

  const levelThree = [
    ["Nepal", "What is the official name of Nepal?", "Federal Democratic Republic of Nepal", ["Kingdom of Nepal", "Republic of Kathmandu", "Himalayan State of Nepal"]],
    ["Nepal", "How many provinces are there in Nepal?", "7", ["5", "6", "8"]],
    ["Nepal", "Which is the highest mountain in Nepal?", "Mount Everest", ["Annapurna", "Dhaulagiri", "Manaslu"]],
    ["Nepal", "Which is the deepest lake of Nepal?", "Shey Phoksundo Lake", ["Phewa Lake", "Begnas Lake", "Rara Lake"]],
    ["Nepal", "Which place is famous for Sagarmatha National Park?", "Solukhumbu", ["Jhapa", "Parsa", "Banke"]],
    ["Nepal", "Which city is called the city of temples?", "Kathmandu", ["Pokhara", "Biratnagar", "Nepalgunj"]],
    ["Nepal", "Which district is famous for tea in Nepal?", "Ilam", ["Kailali", "Parsa", "Rupandehi"]],
    ["Nepal", "Which river is also called Saptakoshi?", "Koshi", ["Bagmati", "Karnali", "Seti"]],
    ["Nepal", "Which valley includes Kathmandu, Lalitpur, and Bhaktapur?", "Kathmandu Valley", ["Pokhara Valley", "Dang Valley", "Surkhet Valley"]],
    ["Nepal", "Which place is famous for wildlife safari in Nepal?", "Chitwan", ["Mustang", "Dolpa", "Manang"]],
    ["Geography", "Which line divides Earth into northern and southern halves?", "Equator", ["Prime Meridian", "Tropic of Cancer", "Arctic Circle"]],
    ["Geography", "Which direction does the sun rise from?", "East", ["West", "North", "South"]],
    ["Geography", "Which is the largest ocean?", "Pacific Ocean", ["Indian Ocean", "Atlantic Ocean", "Arctic Ocean"]],
    ["Geography", "Which continent is Nepal located in?", "Asia", ["Europe", "Africa", "Australia"]],
    ["Geography", "What is a globe?", "A model of Earth", ["A type of map book", "A mountain tool", "A weather machine"]],
    ["Science", "Which planet is known as the Red Planet?", "Mars", ["Venus", "Jupiter", "Saturn"]],
    ["Science", "Which gas do plants take in for photosynthesis?", "Carbon dioxide", ["Oxygen", "Nitrogen", "Helium"]],
    ["Science", "Which organ pumps blood?", "Heart", ["Lungs", "Brain", "Stomach"]],
    ["Science", "Which force pulls objects toward Earth?", "Gravity", ["Friction", "Sound", "Light"]],
    ["Science", "What is H2O commonly called?", "Water", ["Salt", "Oxygen", "Sugar"]],
    ["Community", "Who designs buildings?", "Architect", ["Doctor", "Pilot", "Farmer"]],
    ["Community", "Who repairs electrical wiring?", "Electrician", ["Tailor", "Chef", "Nurse"]],
    ["Community", "Who helps in a hospital with patient care?", "Nurse", ["Driver", "Carpenter", "Singer"]],
    ["Community", "Who writes news reports?", "Journalist", ["Farmer", "Pilot", "Mason"]],
    ["Community", "Who argues cases in court?", "Lawyer", ["Chef", "Tailor", "Driver"]],
    ["Sports", "How many players are on one volleyball team on court?", "6", ["5", "7", "11"]],
    ["Sports", "Which sport has checkmate?", "Chess", ["Football", "Cricket", "Badminton"]],
    ["Sports", "Which sport has runs and wickets?", "Cricket", ["Football", "Volleyball", "Chess"]],
    ["Sports", "Which sport has goals and goalkeepers?", "Football", ["Cricket", "Chess", "Swimming"]],
    ["Sports", "Which sport is played in a swimming pool?", "Swimming", ["Cricket", "Chess", "Kabaddi"]],
    ["Culture", "Which festival is also called Deepawali in Nepal?", "Tihar", ["Dashain", "Holi", "Teej"]],
    ["Culture", "Which festival celebrates Buddha's birth?", "Buddha Jayanti", ["Holi", "Dashain", "Tihar"]],
    ["Culture", "Which festival is linked with colors?", "Holi", ["Teej", "Tihar", "Dashain"]],
    ["Culture", "Which Nepali food includes rice, lentil soup, and vegetables?", "Dal bhat tarkari", ["Pizza", "Burger", "Pasta"]],
    ["Culture", "Which traditional Nepali instrument is a drum?", "Madal", ["Flute only", "Keyboard", "Guitar only"]]
  ];

  return (level === 1 ? levelOne : level === 2 ? levelTwo : levelThree).map(([topic, prompt, answer, distractors]) =>
    makeQuestion(level, "GK", topic, prompt, answer, distractors)
  );
}

function createTournament() {
  const shuffled = shuffle(houses);
  return {
    champion: null,
    matches: [
      { id: "semi-1", name: "Semi Final 1", teams: [shuffled[0], shuffled[1]], winner: null },
      { id: "semi-2", name: "Semi Final 2", teams: [shuffled[2], shuffled[3]], winner: null },
      { id: "final", name: "Final", teams: [], winner: null }
    ]
  };
}

function getQuestionList() {
  return questions.filter((question) => {
    const subjectMatches = state.subject === "Mixed" || question.subject === state.subject;
    return question.level === state.level && subjectMatches;
  });
}

function prepareQuestionQueue() {
  state.questionQueue = shuffle(getQuestionList());
  state.questionIndex = { left: 0, right: state.questionQueue.length > 1 ? 1 : 0 };
}

function getSideQuestion(side) {
  return state.questionQueue[state.questionIndex[side] % state.questionQueue.length];
}

function playTone(frequency, duration, type = "sine") {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  const context = new AudioContextClass();
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.08, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + duration);
}

function correctSound() {
  playTone(660, 0.1, "triangle");
  setTimeout(() => playTone(880, 0.12, "triangle"), 80);
}

function wrongSound() {
  playTone(180, 0.18, "sawtooth");
}

function winSound() {
  [523, 659, 784, 1046].forEach((note, index) => {
    setTimeout(() => playTone(note, 0.18, "triangle"), index * 120);
  });
}

function setLevel(level) {
  state.level = level;
  render();
}

function setSubject(subject) {
  state.subject = subject;
  render();
}

function startTournament() {
  prepareQuestionQueue();
  state.tournament = createTournament();
  state.activeMatch = null;
  state.screen = "bracket";
  render();
}

function playMatch(matchId) {
  state.activeMatch = state.tournament.matches.find((match) => match.id === matchId);
  prepareQuestionQueue();
  state.answers = emptyAnswers();
  state.scores = { left: 0, right: 0 };
  state.message = "Tap an option to answer instantly.";
  state.winner = null;
  state.screen = "match";
  render();
}

function backToBracket() {
  state.screen = "bracket";
  render();
}

function goHome() {
  state.screen = "setup";
  state.activeMatch = null;
  state.winner = null;
  render();
}

function chooseOption(side, optionIndex) {
  const answer = state.answers[side];
  if (answer.submitted || state.winner) return;

  const question = getSideQuestion(side);
  const selected = question.options[optionIndex];
  const isCorrect = selected === question.answer;
  const [leftTeam, rightTeam] = state.activeMatch.teams;
  const team = side === "left" ? leftTeam : rightTeam;

  answer.selected = selected;
  answer.submitted = true;
  answer.correct = isCorrect;

  if (isCorrect) {
    const opponent = side === "left" ? "right" : "left";
    state.scores[side] += 1;
    state.scores[opponent] = Math.max(0, state.scores[opponent] - 1);
    state.message = `${team.name} House is correct, gains 1 pull, and the opponent loses 1.`;
    correctSound();

    if (state.scores[side] >= targetPulls) {
      state.winner = team;
      state.message = `${team.name} House wins the match.`;
      winSound();
      render();
      return;
    }
  } else {
    state.message = `${team.name} House is wrong. Correct answer: ${question.answer}.`;
    wrongSound();
  }

  render();
  setTimeout(() => advanceSide(side), 850);
}

function advanceSide(side) {
  if (state.winner) return;

  const step = state.questionQueue.length > 1 ? 2 : 1;
  state.questionIndex[side] = (state.questionIndex[side] + step) % state.questionQueue.length;
  state.answers[side] = { selected: null, submitted: false, correct: null };
  render();
}

function continueTournament() {
  const match = state.tournament.matches.find((item) => item.id === state.activeMatch.id);
  match.winner = state.winner;

  const semiWinners = state.tournament.matches
    .filter((item) => item.id.startsWith("semi"))
    .map((item) => item.winner)
    .filter(Boolean);

  const final = state.tournament.matches.find((item) => item.id === "final");
  if (semiWinners.length === 2) {
    final.teams = semiWinners;
  }

  if (match.id === "final") {
    state.tournament.champion = state.winner;
  }

  state.screen = "bracket";
  state.activeMatch = null;
  render();
}

function nextMatch() {
  return state.tournament.matches.find((match) => match.teams.length === 2 && !match.winner);
}

function confettiHtml() {
  if (!state.winner) return "";
  const colors = ["#2563eb", "#dc2626", "#16a34a", "#eab308", "#ffffff"];
  return `
    <div class="confetti">
      ${Array.from({ length: 46 }, (_, index) => {
        const left = (index * 17) % 100;
        return `<span style="--left:${left}%;--confetti-color:${colors[index % colors.length]};animation-delay:${(index % 8) * 0.1}s"></span>`;
      }).join("")}
    </div>
  `;
}

function setupScreen() {
  return `
    <section class="screen center-screen">
      <div>
        <p class="eyebrow">Classroom Smart Board</p>
        <h1 class="title">House Tug Quiz</h1>
      </div>

      <div class="setup-block">
        <p class="setup-label">Select Level</p>
        <div class="level-grid">
          ${[
            { level: 1, label: "Level 1", range: "Class 3-4" },
            { level: 2, label: "Level 2", range: "Class 5-6" },
            { level: 3, label: "Level 3", range: "Class 7-8" }
          ].map((item) => `
            <button class="level-btn ${state.level === item.level ? "active" : ""}" onclick="setLevel(${item.level})">
              <strong>${item.label}</strong>
              <span>${item.range}</span>
            </button>
          `).join("")}
        </div>
      </div>

      <div class="setup-block">
        <p class="setup-label">Select Subject</p>
        <div class="subject-grid">
          ${subjects.map((subject) => `
            <button class="subject-btn ${state.subject === subject ? "active" : ""}" onclick="setSubject('${subject}')">
              ${subject}
            </button>
          `).join("")}
        </div>
      </div>

      <button class="primary" onclick="startTournament()">New Tournament</button>
    </section>
  `;
}

function bracketScreen() {
  const active = nextMatch();
  return `
    <section class="screen">
      <div class="topbar">
        <div>
          <p class="eyebrow">${state.subject} - Level ${state.level}</p>
          <h1>House Championship</h1>
        </div>
        <div class="top-actions">
          <button class="secondary" onclick="goHome()">Home</button>
          <button class="secondary" onclick="startTournament()">Shuffle Tournament</button>
        </div>
      </div>

      <div class="bracket-grid">
        ${state.tournament.matches.map((match) => `
          <article class="match-card ${active && active.id === match.id ? "active" : ""}">
            <h3>${match.name}</h3>
            ${match.teams.length ? match.teams.map((team) => `
              <div class="team-line ${match.winner && match.winner.id === team.id ? "winner-line" : ""}" style="--team-color:${team.color}">
                ${team.name} House
              </div>
            `).join("") : `<div class="team-line" style="--team-color:#94a3b8">Waiting for winners</div>`}
            ${match.winner ? `<strong>${match.winner.name} House wins</strong>` : ""}
            ${match.teams.length === 2 && !match.winner ? `<button class="primary" onclick="playMatch('${match.id}')">Play Match</button>` : ""}
          </article>
        `).join("")}
      </div>

      ${state.tournament.champion ? `<div class="champion">Champion: ${state.tournament.champion.name} House</div>` : ""}
    </section>
  `;
}

function questionCard(question) {
  return `
    <section class="side-question">
      <div class="question-tags">
        <span>${question.subject}</span>
        <span>${question.topic}</span>
        <span>MCQ</span>
      </div>
      <h2>${question.prompt}</h2>
    </section>
  `;
}

function answerPanel(side, team, question) {
  const answer = state.answers[side];
  const feedbackClass = answer.correct === true ? "correct" : answer.correct === false ? "wrong" : "";
  const feedbackText = answer.correct === true ? "Correct" : answer.correct === false ? `Wrong - Answer: ${question.answer}` : "Tap an option";

  return `
    <section class="answer-panel ${feedbackClass}" style="--team-color:${team.color}">
      <div class="team-header">
        <p>${side === "left" ? "Left Team" : "Right Team"}</p>
        <h3>${team.name} House</h3>
        <p>${team.chant}</p>
      </div>

      ${questionCard(question)}

      <div class="answers">
        ${question.options.map((option, index) => {
          const selected = answer.selected === option;
          const isCorrectOption = answer.submitted && option === question.answer;
          const isWrongSelection = answer.submitted && selected && option !== question.answer;
          const optionClass = [
            selected ? "selected" : "",
            isCorrectOption ? "correct-option" : "",
            isWrongSelection ? "wrong-option" : ""
          ].filter(Boolean).join(" ");

          return `
            <button
              class="answer-btn ${optionClass}"
              ${answer.submitted ? "disabled" : ""}
              onclick="chooseOption('${side}', ${index})"
            >
              ${option}
            </button>
          `;
        }).join("")}
      </div>

      <span class="feedback ${feedbackClass}">${feedbackText}</span>
    </section>
  `;
}

function matchScreen() {
  const [leftTeam, rightTeam] = state.activeMatch.teams;
  const leftQuestion = getSideQuestion("left");
  const rightQuestion = getSideQuestion("right");
  const pullPosition = state.scores.right - state.scores.left;

  return `
    ${confettiHtml()}
    <section class="screen arena">
      <div class="topbar">
        <div class="top-actions">
          <button class="secondary" onclick="goHome()">Home</button>
          <button class="secondary" onclick="backToBracket()">Back</button>
        </div>
        <div>
          <p class="eyebrow">${state.activeMatch.name} - ${state.subject} - Level ${state.level}</p>
          <h2>${leftTeam.name} vs ${rightTeam.name}</h2>
        </div>
        <div class="target-pill">First to ${targetPulls} pulls</div>
      </div>

      <div class="rope-track">
        <div class="center-line"></div>
        <div class="rope" style="transform:translateX(${pullPosition * 9}%)">
          <span class="knot"></span>
          <span class="rope-line"></span>
          <span class="knot"></span>
          <span class="rope-line"></span>
          <span class="knot"></span>
        </div>
      </div>

      <div class="score-row">
        <strong>${leftTeam.name}: ${state.scores.left}</strong>
        <span>${state.message}</span>
        <strong>${rightTeam.name}: ${state.scores.right}</strong>
      </div>

      <div class="split-screen">
        ${answerPanel("left", leftTeam, leftQuestion)}
        ${answerPanel("right", rightTeam, rightQuestion)}
      </div>

      ${state.winner ? `
        <div class="winner-box">
          <h2>${state.winner.name} House wins</h2>
          <button class="primary" onclick="continueTournament()">Continue Tournament</button>
        </div>
      ` : ""}
    </section>
  `;
}

function render() {
  if (state.screen === "setup") {
    app.innerHTML = setupScreen();
  } else if (state.screen === "bracket") {
    app.innerHTML = bracketScreen();
  } else {
    app.innerHTML = matchScreen();
  }
}

render();
