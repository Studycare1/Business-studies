// Business Studies PYQ question bank — BSEB Class 12
const pyqData = {
  "ch1": {
    "title": "Ch 1 – Nature and Significance of Management",
    "questions": [
      { "q": "“Management is a profession.” This statement is of:", "o": ["George R. Terry", "American Management Association", "Henri Fayol", "None of these"], "a": "B", "e": "American Management Association considers management as a profession." },
      { "q": "The social responsibility of management is:", "o": ["towards all", "towards employees only", "towards the government", "towards consumers only"], "a": "A", "e": "Management has social responsibility towards all stakeholders." },
      { "q": "Management is an art of:", "o": ["doing work himself", "taking work from others", "both for doing work himself and taking work from others", "none of these"], "a": "C", "e": "Management involves both doing work and getting work done through others." },
      { "q": "The nature of management is:", "o": ["as an inborn ability", "as an acquired ability", "as an inborn ability and as an acquired ability both", "none of these"], "a": "C", "e": "Management is both an inborn ability and an acquired ability." },
      { "q": "Management science is in which form of science?", "o": ["Pure Science", "Soft Science", "Semi-science", "None of these"], "a": "B", "e": "Management is a soft science." },
      { "q": "Which of the following is not an objective of management?", "o": ["earning profits", "growth of the organisation", "providing employment", "policy making"], "a": "D", "e": "Policy making is not an objective of management." },
      { "q": "In the nature of social responsibility of management applies the rule of:", "o": ["buyer beware", "seller beware", "Both of the two", "none of these"], "a": "B", "e": "The rule of 'seller beware' applies in social responsibility." },
      { "q": "How does a manager achieve his objectives?", "o": ["Through efficiency", "Through effectiveness", "Through efficiency and effectiveness", "None of these"], "a": "C", "e": "A manager achieves objectives through both efficiency and effectiveness." },
      { "q": "The output factor out of the following factors is:", "o": ["Money", "Profit", "Material", "Staffing"], "a": "B", "e": "Profit is the output factor." },
      { "q": "Whose speciality happens to be 'personal skill'?", "o": ["Profession", "Art", "Science", "None of these"], "a": "B", "e": "Personal skill is the speciality of art." },
      { "q": "Management is the servant of:", "o": ["Government", "Administration", "Both (a) and (b)", "None of the above"], "a": "B", "e": "Management is the servant of administration." },
      { "q": "Management is:", "o": ["art", "science", "Both (a) and (b)", "Profession"], "a": "C", "e": "Management is both art and science." },
      { "q": "The principles of physics and chemistry are stable. What is your opinion about management?", "o": ["Stable", "Unstable", "No principle is available", "None of these"], "a": "B", "e": "Management principles are unstable (dynamic)." },
      { "q": "Management has three dimensions — work, people and:", "o": ["target", "operations", "time limit", "society"], "a": "B", "e": "The three dimensions are work, people, and operations." },
      { "q": "“Management is the development of men and not the direction of things....” This statement is of:", "o": ["Lawrence A. Appley", "R. C. Davis", "Keith and Gubellini", "George R. Terry"], "a": "A", "e": "This statement is by Lawrence A. Appley." },
      { "q": "Management is a delicate responsibility as it involves:", "o": ["money", "machines", "men", "materials"], "a": "C", "e": "Management involves men, making it a delicate responsibility." },
      { "q": "The foremost need of development in a country is of:", "o": ["physical resources", "economic resources", "efficient management", "none of these"], "a": "C", "e": "Efficient management is the foremost need for development." },
      { "q": "Mental work is:", "o": ["Production", "Management", "Marketing", "None of these"], "a": "B", "e": "Management is mental work." },
      { "q": "Which of the following is not an objective of management?", "o": ["Development of an organisation", "Creating the opportunities for employment providing employment to people", "Creation of policies and clauses", "For preparing projects"], "a": "D", "e": "Preparing projects is not an objective of management." },
      { "q": "What kind of process is management?", "o": ["Hierarchical", "Organisational", "Mental", "Universal"], "a": "D", "e": "Management is a universal process." }
    ]
  },
  "ch2": {
    "title": "Ch 2 – Principles of Management",
    "questions": [
      { "q": "Taylor's principle of 'Harmony, not Discord' emphasises:", "o": ["Mental revolution between management and workers", "Division of work", "Unity of command", "Remuneration"], "a": "A", "e": "It stresses complete harmony between management and workers." },
      { "q": "Fayol's principle of 'Unity of Command' means:", "o": ["One boss for one employee", "One plan for one goal", "Equal pay for equal work", "Centralisation"], "a": "A", "e": "Each employee should receive orders from only one superior." }
    ]
  },
  "ch3": {
    "title": "Ch 3 – Business Environment",
    "questions": [
      { "q": "Business environment includes:", "o": ["Internal factors only", "External factors only", "Both internal and external factors", "None"], "a": "C", "e": "Business environment includes both internal and external factors." },
      { "q": "Which of the following is a component of business environment?", "o": ["Economic environment", "Political environment", "Social environment", "All of these"], "a": "D", "e": "All are components of business environment." }
    ]
  },
  "ch4": {
    "title": "Ch 4 – Planning",
    "questions": [
      { "q": "Planning is:", "o": ["Future-oriented", "Past-oriented", "Present-oriented", "None"], "a": "A", "e": "Planning is future-oriented." },
      { "q": "Which of the following is a limitation of planning?", "o": ["Rigidity", "Flexibility", "Coordination", "Efficiency"], "a": "A", "e": "Rigidity is a limitation of planning." }
    ]
  },
  "ch5": {
    "title": "Ch 5 – Organising",
    "questions": [
      { "q": "Organising is a process of:", "o": ["Creating structure", "Destroying structure", "Avoiding structure", "None"], "a": "A", "e": "Organising creates structure." },
      { "q": "Which of the following is a type of organisation?", "o": ["Formal", "Informal", "Both", "None"], "a": "C", "e": "Both formal and informal organisations exist." }
    ]
  },
  "ch6": {
    "title": "Ch 6 – Staffing",
    "questions": [
      { "q": "Staffing is a process of:", "o": ["Recruitment", "Selection", "Training", "All of these"], "a": "D", "e": "Staffing includes recruitment, selection, and training." },
      { "q": "Which of the following is a function of staffing?", "o": ["Planning", "Organising", "Recruitment", "Controlling"], "a": "C", "e": "Recruitment is a staffing function." }
    ]
  },
  "ch7": {
    "title": "Ch 7 – Directing",
    "questions": [
      { "q": "Directing is a process of:", "o": ["Guiding", "Supervising", "Motivating", "All of these"], "a": "D", "e": "Directing includes guiding, supervising, and motivating." },
      { "q": "Which of the following is an element of directing?", "o": ["Leadership", "Communication", "Motivation", "All of these"], "a": "D", "e": "All are elements of directing." }
    ]
  },
  "ch8": {
    "title": "Ch 8 – Controlling",
    "questions": [
      { "q": "Controlling is a process of:", "o": ["Setting standards", "Measuring performance", "Comparing", "All of these"], "a": "D", "e": "Controlling involves setting standards, measuring, and comparing." },
      { "q": "Which of the following is a step in controlling?", "o": ["Planning", "Organising", "Comparing performance", "Staffing"], "a": "C", "e": "Comparing performance is a controlling step." }
    ]
  },
  "ch9": {
    "title": "Ch 9 – Financial Management",
    "questions": [
      { "q": "Financial management deals with:", "o": ["Procurement of funds", "Utilisation of funds", "Both", "None"], "a": "C", "e": "Financial management deals with both procurement and utilisation of funds." },
      { "q": "Which of the following is a financial decision?", "o": ["Investment decision", "Financing decision", "Dividend decision", "All of these"], "a": "D", "e": "All are financial decisions." }
    ]
  },
  "ch10": {
    "title": "Ch 10 – Financial Markets",
    "questions": [
      { "q": "Financial market includes:", "o": ["Money market", "Capital market", "Both", "None"], "a": "C", "e": "Financial market includes both money and capital markets." },
      { "q": "Which of the following is a money market instrument?", "o": ["Treasury bill", "Equity share", "Debenture", "None"], "a": "A", "e": "Treasury bill is a money market instrument." }
    ]
  },
  "ch11": {
    "title": "Ch 11 – Marketing Management",
    "questions": [
      { "q": "Marketing management deals with:", "o": ["Product", "Price", "Place", "All of these"], "a": "D", "e": "Marketing management deals with product, price, place, and promotion." },
      { "q": "Which of the following is a marketing function?", "o": ["Planning", "Organising", "Marketing research", "Controlling"], "a": "C", "e": "Marketing research is a marketing function." }
    ]
  },
  "ch12": {
    "title": "Ch 12 – Consumer Protection",
    "questions": [
      { "q": "Consumer protection is related to:", "o": ["Consumer rights", "Consumer responsibilities", "Both", "None"], "a": "C", "e": "Consumer protection is related to both rights and responsibilities." },
      { "q": "Which of the following is a consumer right?", "o": ["Right to safety", "Right to information", "Right to choose", "All of these"], "a": "D", "e": "All are consumer rights." }
    ]
  },
  "ch13": {
    "title": "Ch 13 – Entrepreneurship Development",
    "questions": [
      { "q": "Entrepreneurship is a process of:", "o": ["Creating a new venture", "Managing an existing venture", "Both", "None"], "a": "C", "e": "Entrepreneurship includes creating and managing ventures." },
      { "q": "Which of the following is an entrepreneurship function?", "o": ["Innovation", "Risk-bearing", "Organising", "All of these"], "a": "D", "e": "All are entrepreneurship functions." }
    ]
  }
};
