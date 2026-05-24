const houses = [
  { id: "blue", name: "Blue", color: "#2563eb", chant: "Steady minds, strong pull" },
  { id: "red", name: "Red", color: "#dc2626", chant: "Fast answers, fierce pull" },
  { id: "green", name: "Green", color: "#16a34a", chant: "Sharp thinking, calm power" },
  { id: "yellow", name: "Yellow", color: "#eab308", chant: "Bright ideas, bold moves" }
];

const subjects = ["All", "Maths", "Computer"];

const questions = buildQuestionBank();

function makeQuestion(level, subject, topic, type, prompt, answer, options = null, acceptedAnswers = null) {
  return {
    level,
    subject,
    topic,
    type,
    prompt,
    answer: String(answer),
    ...(options ? { options: options.map(String) } : {}),
    ...(acceptedAnswers ? { acceptedAnswers: acceptedAnswers.map(String) } : {})
  };
}

function numberOptions(answer, spread = 4) {
  const values = new Set([answer]);
  let offset = 1;

  while (values.size < 4) {
    values.add(Math.max(0, answer + offset * spread));
    if (values.size < 4) values.add(Math.max(0, answer - offset * spread));
    offset += 1;
  }

  return shuffle([...values]).map(String);
}

function textOptions(answer, distractors) {
  return shuffle([answer, ...distractors]).slice(0, 4);
}

function buildMathQuestions(level) {
  if (level === 1) return buildLevelOneMath();
  if (level === 2) return buildLevelTwoMath();
  return buildLevelThreeMath();
}

function buildLevelOneMath() {
  const list = [];

  for (let i = 0; i < 15; i += 1) {
    const a = 18 + i * 3;
    const b = 7 + (i % 8);
    list.push(makeQuestion(1, "Maths", "Addition", "mcq", `What is ${a} + ${b}?`, a + b, numberOptions(a + b, 3)));
  }

  for (let i = 0; i < 15; i += 1) {
    const answer = 12 + i;
    const b = 8 + (i % 7);
    const a = answer + b;
    list.push(makeQuestion(1, "Maths", "Subtraction", "mcq", `What is ${a} - ${b}?`, answer, numberOptions(answer, 2)));
  }

  for (let i = 0; i < 10; i += 1) {
    const a = 2 + (i % 5);
    const b = 4 + i;
    const answer = a * b;
    list.push(makeQuestion(1, "Maths", "Multiplication", "mcq", `What is ${a} x ${b}?`, answer, numberOptions(answer, a)));
  }

  for (let i = 0; i < 10; i += 1) {
    const answer = 3 + (i % 8);
    const divisor = 2 + (i % 5);
    const dividend = answer * divisor;
    list.push(makeQuestion(1, "Maths", "Division", "mcq", `What is ${dividend} divided by ${divisor}?`, answer, numberOptions(answer, 1)));
  }

  return list;
}

function buildLevelTwoMath() {
  const list = [];

  for (let i = 0; i < 12; i += 1) {
    const a = 125 + i * 17;
    const b = 64 + i * 9;
    list.push(makeQuestion(2, "Maths", "Addition", "mcq", `What is ${a} + ${b}?`, a + b, numberOptions(a + b, 10)));
  }

  for (let i = 0; i < 12; i += 1) {
    const b = 73 + i * 8;
    const answer = 146 + i * 11;
    const a = answer + b;
    list.push(makeQuestion(2, "Maths", "Subtraction", "mcq", `What is ${a} - ${b}?`, answer, numberOptions(answer, 8)));
  }

  for (let i = 0; i < 13; i += 1) {
    const a = 7 + (i % 9);
    const b = 11 + i;
    const answer = a * b;
    list.push(makeQuestion(2, "Maths", "Multiplication", "mcq", `What is ${a} x ${b}?`, answer, numberOptions(answer, a)));
  }

  for (let i = 0; i < 13; i += 1) {
    const answer = 9 + i;
    const divisor = 6 + (i % 8);
    const dividend = answer * divisor;
    list.push(makeQuestion(2, "Maths", "Division", "mcq", `What is ${dividend} divided by ${divisor}?`, answer, numberOptions(answer, 2)));
  }

  return list;
}

function buildLevelThreeMath() {
  const list = [];

  for (let i = 0; i < 15; i += 1) {
    const a = 18 + i;
    const b = 14 + (i % 10);
    const answer = a * b;
    list.push(makeQuestion(3, "Maths", "Multiplication", "mcq", `What is ${a} x ${b}?`, answer, numberOptions(answer, 12)));
  }

  for (let i = 0; i < 15; i += 1) {
    const answer = i % 2 === 0 ? "True" : "False";
    const divisor = 6 + (i % 7);
    const quotient = 8 + i;
    const dividend = divisor * quotient;
    const shown = answer === "True" ? quotient : quotient + 2;
    list.push(makeQuestion(3, "Maths", "Division", "truefalse", `${dividend} divided by ${divisor} is ${shown}.`, answer));
  }

  for (let i = 0; i < 10; i += 1) {
    const a = 420 + i * 37;
    const b = 185 + i * 16;
    const answer = a + b;
    list.push(makeQuestion(3, "Maths", "Addition", "fill", `Fill in the blank: ${a} + ${b} = ____.`, answer, null, [answer]));
  }

  for (let i = 0; i < 10; i += 1) {
    const answer = 215 + i * 23;
    const b = 146 + i * 11;
    const a = answer + b;
    list.push(makeQuestion(3, "Maths", "Subtraction", "fill", `Fill in the blank: ${a} - ${b} = ____.`, answer, null, [answer]));
  }

  return list;
}

function buildComputerQuestions(level) {
  if (level === 1) return buildLevelOneComputer();
  if (level === 2) return buildLevelTwoComputer();
  return buildLevelThreeComputer();
}

function buildLevelOneComputer() {
  const inputDevices = ["Keyboard", "Mouse", "Scanner", "Microphone", "Webcam", "Joystick", "Touchpad", "Barcode reader", "Light pen", "Touch screen"];
  const outputDevices = ["Monitor", "Printer", "Speaker", "Projector", "Headphones", "Plotter", "LED display", "Smart board", "Braille printer", "3D printer"];
  const hardware = ["CPU", "RAM", "Hard disk", "Keyboard", "Mouse", "Monitor", "Motherboard", "Printer", "Speaker", "Webcam"];
  const software = ["MS Paint", "Calculator", "Windows", "Web browser", "Typing tutor", "Antivirus", "WordPad", "Notepad", "Game app", "Media player"];
  const fullForms = [
    ["PC", "Personal Computer"],
    ["CPU", "Central Processing Unit"],
    ["USB", "Universal Serial Bus"],
    ["WWW", "World Wide Web"],
    ["AI", "Artificial Intelligence"]
  ];
  const internet = [
    ["Which app helps us open websites?", "Web browser", ["Paint", "Calculator", "Camera"]],
    ["What connects many computers around the world?", "Internet", ["Printer", "Keyboard", "Speaker"]],
    ["Which one is a website address?", "URL", ["CPU", "RAM", "USB"]],
    ["Which button loads a web page again?", "Refresh", ["Delete", "Caps Lock", "Shift"]],
    ["Which one is used to search information online?", "Search engine", ["Monitor", "Joystick", "Speaker"]]
  ];
  const list = [];

  inputDevices.forEach((device) => {
    list.push(makeQuestion(1, "Computer", "Input devices", "mcq", `Which one is an input device?`, device, textOptions(device, outputDevices.slice(0, 6))));
  });

  outputDevices.forEach((device) => {
    list.push(makeQuestion(1, "Computer", "Output devices", "mcq", `Which one is an output device?`, device, textOptions(device, inputDevices.slice(0, 6))));
  });

  hardware.forEach((item) => {
    list.push(makeQuestion(1, "Computer", "Hardware/software", "mcq", `Which one is hardware?`, item, textOptions(item, software.slice(0, 6))));
  });

  software.forEach((item) => {
    list.push(makeQuestion(1, "Computer", "Hardware/software", "mcq", `Which one is software?`, item, textOptions(item, hardware.slice(0, 6))));
  });

  fullForms.forEach(([shortForm, answer]) => {
    list.push(makeQuestion(1, "Computer", "Full forms", "mcq", `What does ${shortForm} stand for?`, answer, textOptions(answer, ["Power Cable", "Program Card", "Print Copy", "Personal Code"])));
  });

  internet.forEach(([prompt, answer, distractors]) => {
    list.push(makeQuestion(1, "Computer", "Internet", "mcq", prompt, answer, textOptions(answer, distractors)));
  });

  return list;
}

function buildLevelTwoComputer() {
  const fullForms = [
    ["CPU", "Central Processing Unit"], ["RAM", "Random Access Memory"], ["ROM", "Read Only Memory"], ["USB", "Universal Serial Bus"], ["HTML", "HyperText Markup Language"],
    ["URL", "Uniform Resource Locator"], ["WWW", "World Wide Web"], ["LAN", "Local Area Network"], ["WAN", "Wide Area Network"], ["IP", "Internet Protocol"],
    ["AI", "Artificial Intelligence"], ["ICT", "Information and Communication Technology"], ["PDF", "Portable Document Format"], ["HTTP", "HyperText Transfer Protocol"], ["GPS", "Global Positioning System"]
  ];
  const internet = [
    ["Which protocol is commonly used for secure websites?", "HTTPS", ["CPU", "RAM", "FTP"]],
    ["What is used to send and receive email?", "Email service", ["Spreadsheet", "Mouse pad", "Paint brush"]],
    ["What stores websites on the Internet?", "Web server", ["Speaker", "Keyboard", "Scanner"]],
    ["Which one helps find information online?", "Search engine", ["Word processor", "Calculator", "Media player"]],
    ["What should you not share online?", "Password", ["Favorite color", "School subject", "Weather"]],
    ["Which one is an example of a web browser?", "Chrome", ["Excel", "Paint", "Notepad"]],
    ["Which symbol is usually found in an email address?", "@", ["#", "$", "&"]],
    ["What is downloading?", "Receiving files from the Internet", ["Deleting a file", "Printing a page", "Typing text"]],
    ["What is uploading?", "Sending files to the Internet", ["Turning off Wi-Fi", "Opening calculator", "Changing wallpaper"]],
    ["Which network covers a small area like a school lab?", "LAN", ["WAN", "CPU", "ROM"]]
  ];
  const ai = [
    ["AI can help a phone recognize a face.", "True"],
    ["AI always works without data.", "False"],
    ["A chatbot is an example of AI.", "True"],
    ["AI can help recommend videos.", "True"],
    ["AI means Automatic Ink.", "False"],
    ["AI can classify pictures.", "True"],
    ["AI never makes mistakes.", "False"],
    ["Voice assistants can use AI.", "True"],
    ["AI is only used in games.", "False"],
    ["AI can help translate languages.", "True"]
  ];
  const hardwareSoftware = [
    ["Which part stores data permanently?", "Hard disk", ["RAM", "Speaker", "Mouse"]],
    ["Which memory is temporary?", "RAM", ["ROM", "Printer", "Monitor"]],
    ["Which one is an operating system?", "Windows", ["Keyboard", "Mouse", "Printer"]],
    ["Which one protects a computer from viruses?", "Antivirus", ["Joystick", "Scanner", "Projector"]],
    ["Which part is called the brain of the computer?", "CPU", ["Monitor", "Printer", "Mouse"]],
    ["Which software helps type documents?", "Word processor", ["Speaker", "Webcam", "CPU"]],
    ["Which part displays output?", "Monitor", ["Keyboard", "Mouse", "Microphone"]],
    ["Which one stores instructions for a computer?", "Software", ["Cable", "Desk", "Chair"]],
    ["Which device prints on paper?", "Printer", ["Monitor", "Scanner", "Mouse"]],
    ["Which one is used to point and click?", "Mouse", ["Speaker", "Projector", "Printer"]]
  ];
  const devices = [
    ["A microphone is used to input:", "Sound", ["Printed paper", "Display", "Heat"]],
    ["A scanner changes paper documents into:", "Digital copy", ["Sound", "Electricity", "Internet"]],
    ["A projector is mainly used to:", "Show output on a large screen", ["Type letters", "Record voice", "Store files"]],
    ["A webcam captures:", "Video", ["Printed text", "Music output", "Power supply"]],
    ["A touch screen works as:", "Input and output device", ["Only storage", "Only printer", "Only speaker"]]
  ];
  const list = [];

  fullForms.forEach(([shortForm, answer]) => {
    list.push(makeQuestion(2, "Computer", "Full forms", "mcq", `What does ${shortForm} stand for?`, answer, textOptions(answer, ["Central Power Utility", "Computer Program Unit", "Personal Computer System", "Digital Processing Form"])));
  });

  internet.forEach(([prompt, answer, distractors]) => {
    list.push(makeQuestion(2, "Computer", "Internet", "mcq", prompt, answer, textOptions(answer, distractors)));
  });

  ai.forEach(([prompt, answer]) => {
    list.push(makeQuestion(2, "Computer", "AI basics", "mcq", prompt, answer, ["True", "False", "Sometimes", "Never"]));
  });

  hardwareSoftware.forEach(([prompt, answer, distractors]) => {
    list.push(makeQuestion(2, "Computer", "Hardware/software", "mcq", prompt, answer, textOptions(answer, distractors)));
  });

  devices.forEach(([prompt, answer, distractors]) => {
    list.push(makeQuestion(2, "Computer", "Input/output devices", "mcq", prompt, answer, textOptions(answer, distractors)));
  });

  return list;
}

function buildLevelThreeComputer() {
  const mcq = [
    ["AI basics", "Which type of data can AI use to learn patterns?", "Training data", ["Printer ink", "Mouse wire", "Empty folder"]],
    ["AI basics", "Which is a responsible use of AI?", "Checking important answers", ["Believing every answer", "Sharing passwords", "Copying blindly"]],
    ["Internet", "What does HTTPS help provide?", "Secure communication", ["Faster typing", "More RAM", "Louder sound"]],
    ["Internet", "Which one identifies a device on a network?", "IP address", ["Font size", "Wallpaper", "Brightness"]],
    ["Hardware/software", "Which component performs calculations?", "CPU", ["Monitor", "Speaker", "Keyboard"]],
    ["Hardware/software", "Which memory loses data when power is off?", "RAM", ["ROM", "Hard disk", "Pen drive"]],
    ["Input devices", "Which device reads printed codes from products?", "Barcode reader", ["Projector", "Speaker", "Plotter"]],
    ["Output devices", "Which device creates hard copy output?", "Printer", ["Scanner", "Mouse", "Microphone"]],
    ["Full forms", "What does PDF stand for?", "Portable Document Format", ["Printed Data File", "Personal Digital Form", "Program Display File"]],
    ["Full forms", "What does HTML stand for?", "HyperText Markup Language", ["High Tech Machine Link", "Home Tool Markup List", "Hyper Transfer Main Language"]],
    ["Internet", "What is a strong password likely to include?", "Letters, numbers, and symbols", ["Only name", "Only 1234", "Only school name"]],
    ["AI basics", "What is a chatbot designed to do?", "Have text conversations", ["Print papers", "Clean keyboard", "Store electricity"]],
    ["Hardware/software", "Which one is system software?", "Operating system", ["Mouse", "Speaker", "Printer paper"]],
    ["Internet", "What does a search engine do?", "Finds information online", ["Controls monitor brightness", "Prints documents", "Records sound"]],
    ["Output devices", "Which device gives audio output?", "Speaker", ["Keyboard", "Mouse", "Scanner"]],
    ["Input devices", "Which device captures images for a computer?", "Webcam", ["Printer", "Speaker", "Monitor"]],
    ["Hardware/software", "Which device is used for long-term storage?", "SSD", ["RAM", "Cache", "Register"]],
    ["AI basics", "Which task can computer vision help with?", "Recognizing objects in images", ["Sharpening pencils", "Charging battery", "Printing faster"]],
    ["Internet", "Which one is unsafe online behavior?", "Sharing passwords", ["Logging out", "Using HTTPS", "Asking a teacher"]],
    ["Full forms", "What does LAN stand for?", "Local Area Network", ["Large Access Number", "Local App Name", "Linked Audio Network"]]
  ];
  const tf = [
    ["AI basics", "AI can help translate languages.", "True"],
    ["AI basics", "AI systems can make mistakes.", "True"],
    ["AI basics", "AI stands for Automatic Internet.", "False"],
    ["Internet", "HTTPS is safer than HTTP for sending private information.", "True"],
    ["Internet", "A URL is the address of a webpage.", "True"],
    ["Internet", "A password should be shared with strangers online.", "False"],
    ["Hardware/software", "An operating system manages computer hardware and software.", "True"],
    ["Hardware/software", "RAM is permanent storage.", "False"],
    ["Input devices", "A microphone is an input device.", "True"],
    ["Output devices", "A printer is an output device.", "True"],
    ["Full forms", "CPU stands for Central Processing Unit.", "True"],
    ["Full forms", "WWW stands for World Wide Window.", "False"],
    ["Internet", "A search engine helps find websites and information.", "True"],
    ["Hardware/software", "Software can be touched like a keyboard.", "False"],
    ["AI basics", "Face unlock can use AI.", "True"]
  ];
  const fill = [
    ["Full forms", "Fill in the blank: CPU stands for Central Processing ____.", "unit", ["unit"]],
    ["Full forms", "Fill in the blank: WWW stands for World Wide ____.", "web", ["web"]],
    ["Full forms", "Fill in the blank: AI stands for Artificial ____.", "intelligence", ["intelligence"]],
    ["Full forms", "Fill in the blank: URL stands for Uniform Resource ____.", "locator", ["locator"]],
    ["Full forms", "Fill in the blank: USB stands for Universal Serial ____.", "bus", ["bus"]],
    ["Internet", "Fill in the blank: A web page address is called a ____.", "url", ["url"]],
    ["Internet", "Fill in the blank: A secret word used to log in is a ____.", "password", ["password"]],
    ["Internet", "Fill in the blank: Sending a file to the Internet is called ____.", "uploading", ["uploading", "upload"]],
    ["Internet", "Fill in the blank: Receiving a file from the Internet is called ____.", "downloading", ["downloading", "download"]],
    ["Hardware/software", "Fill in the blank: The brain of the computer is the ____.", "cpu", ["cpu"]],
    ["Hardware/software", "Fill in the blank: Temporary memory is called ____.", "ram", ["ram"]],
    ["Hardware/software", "Fill in the blank: Programs and apps are called ____.", "software", ["software"]],
    ["Input devices", "Fill in the blank: A device used to record voice is a ____.", "microphone", ["microphone", "mic"]],
    ["Output devices", "Fill in the blank: A device that prints on paper is a ____.", "printer", ["printer"]],
    ["AI basics", "Fill in the blank: AI learns patterns from ____.", "data", ["data"]]
  ];
  const list = [];

  mcq.forEach(([topic, prompt, answer, distractors]) => {
    list.push(makeQuestion(3, "Computer", topic, "mcq", prompt, answer, textOptions(answer, distractors)));
  });

  tf.forEach(([topic, prompt, answer]) => {
    list.push(makeQuestion(3, "Computer", topic, "truefalse", prompt, answer));
  });

  fill.forEach(([topic, prompt, answer, acceptedAnswers]) => {
    list.push(makeQuestion(3, "Computer", topic, "fill", prompt, answer, null, acceptedAnswers));
  });

  return list;
}

function buildQuestionBank() {
  return [1, 2, 3].flatMap((level) => [
    ...buildMathQuestions(level),
    ...buildComputerQuestions(level)
  ]);
}

const state = {
  screen: "setup",
  level: 1,
  subject: "All",
  tournament: null,
  activeMatch: null,
  questionQueue: [],
  questionIndex: { left: 0, right: 1 },
  answers: emptyAnswers(),
  scores: { left: 0, right: 0 },
  message: "Lock an answer to check it instantly.",
  winner: null
};

const app = document.getElementById("app");
const targetPulls = 5;

function emptyAnswers() {
  return {
    left: { value: "", submitted: false, correct: null },
    right: { value: "", submitted: false, correct: null }
  };
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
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
    const subjectMatches = state.subject === "All" || question.subject === state.subject;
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

function checkAnswer(question, value) {
  const normalized = String(value).trim().toLowerCase();
  if (question.type === "fill") {
    return (question.acceptedAnswers || [question.answer]).some(
      (answer) => String(answer).trim().toLowerCase() === normalized
    );
  }
  return String(question.answer).trim().toLowerCase() === normalized;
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
  playTone(660, 0.12, "triangle");
  setTimeout(() => playTone(880, 0.16, "triangle"), 90);
}

function wrongSound() {
  playTone(180, 0.2, "sawtooth");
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
  state.message = "Lock an answer to check it instantly.";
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

function selectAnswer(side, value) {
  if (state.answers[side].submitted || state.winner) return;
  state.answers[side].value = value;
  render();
}

function typeFillAnswer(side, value) {
  if (state.answers[side].submitted || state.winner) return;
  state.answers[side].value = value;
}

function submitAnswer(side) {
  const answer = state.answers[side];
  if (answer.submitted || !answer.value.trim() || state.winner) return;

  const question = getSideQuestion(side);
  const isCorrect = checkAnswer(question, answer.value);
  const [leftTeam, rightTeam] = state.activeMatch.teams;
  const team = side === "left" ? leftTeam : rightTeam;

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
    state.message = `${team.name} House is wrong. Try the next question.`;
    wrongSound();
  }

  render();
  setTimeout(() => advanceSide(side), 850);
}

function advanceSide(side) {
  if (state.winner) return;

  const step = state.questionQueue.length > 1 ? 2 : 1;
  state.questionIndex[side] = (state.questionIndex[side] + step) % state.questionQueue.length;
  state.answers[side] = { value: "", submitted: false, correct: null };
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

function questionCard(question, side) {
  return `
    <section class="side-question ${side}">
      <div class="question-tags">
        <span>${question.subject}</span>
        <span>${question.topic}</span>
        <span>${question.type === "fill" ? "Fill blank" : question.type === "truefalse" ? "True/False" : "MCQ"}</span>
      </div>
      <h2>${question.prompt}</h2>
    </section>
  `;
}

function answerPanel(side, team, question) {
  const answer = state.answers[side];
  const options = question.type === "truefalse" ? ["True", "False"] : question.options;
  const feedbackClass = answer.correct === true ? "correct" : answer.correct === false ? "wrong" : "";
  const feedbackText = answer.correct === true ? "Correct" : answer.correct === false ? `Wrong - Answer: ${question.answer}` : "Ready";

  return `
    <section class="answer-panel ${feedbackClass}" style="--team-color:${team.color}">
      <div class="team-header">
        <p>${side === "left" ? "Left Team" : "Right Team"}</p>
        <h3>${team.name} House</h3>
        <p>${team.chant}</p>
      </div>

      ${questionCard(question, side)}

      ${question.type === "fill" ? `
        <input
          class="fill-input"
          ${answer.submitted ? "disabled" : ""}
          value="${escapeHtml(answer.value)}"
          placeholder="Write answer"
          oninput="typeFillAnswer('${side}', this.value)"
        />
      ` : `
        <div class="answers">
          ${options.map((option) => `
            <button
              class="answer-btn ${answer.value === option ? "selected" : ""}"
              ${answer.submitted ? "disabled" : ""}
              onclick="selectAnswer('${side}', '${escapeAttribute(option)}')"
            >
              ${option}
            </button>
          `).join("")}
        </div>
      `}

      <div class="panel-actions">
        <span class="feedback ${feedbackClass}">${feedbackText}</span>
        <button class="lock-btn" ${answer.submitted ? "disabled" : ""} onclick="submitAnswer('${side}')">
          Check Answer
        </button>
      </div>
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

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttribute(value) {
  return String(value).replaceAll("'", "\\'");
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
