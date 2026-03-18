export type Category = "technology" | "science" | "general" | "history";
export type Difficulty = "foundational" | "intermediate" | "expert";

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  category: Category;
  difficulty: Difficulty;
}

export const CATEGORIES: { value: Category; label: string; icon: string }[] = [
  { value: "technology", label: "Technology", icon: "💻" },
  { value: "science", label: "Science", icon: "🔬" },
  { value: "general", label: "General Knowledge", icon: "🧠" },
  { value: "history", label: "History", icon: "📜" },
];

export const DIFFICULTIES: { value: Difficulty; label: string; time: number }[] = [
  { value: "foundational", label: "Foundational", time: 30 },
  { value: "intermediate", label: "Intermediate", time: 20 },
  { value: "expert", label: "Expert", time: 15 },
];

const allQuestions: Question[] = [
  // Technology
  { id: "t1", question: "Which protocol is used for secure communication over a computer network?", options: ["HTTP", "FTP", "HTTPS", "SMTP"], correctIndex: 2, category: "technology", difficulty: "foundational" },
  { id: "t2", question: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Core Processing Unit"], correctIndex: 0, category: "technology", difficulty: "foundational" },
  { id: "t3", question: "Which data structure uses FIFO (First In, First Out)?", options: ["Stack", "Queue", "Tree", "Graph"], correctIndex: 1, category: "technology", difficulty: "intermediate" },
  { id: "t4", question: "What is the time complexity of binary search?", options: ["O(n)", "O(n²)", "O(log n)", "O(1)"], correctIndex: 2, category: "technology", difficulty: "intermediate" },
  { id: "t5", question: "Which company developed the TypeScript programming language?", options: ["Google", "Apple", "Microsoft", "Meta"], correctIndex: 2, category: "technology", difficulty: "foundational" },
  { id: "t6", question: "What does DNS stand for?", options: ["Domain Name System", "Digital Network Service", "Data Name Server", "Domain Node System"], correctIndex: 0, category: "technology", difficulty: "foundational" },
  { id: "t7", question: "In React, what hook is used to manage side effects?", options: ["useState", "useReducer", "useEffect", "useMemo"], correctIndex: 2, category: "technology", difficulty: "intermediate" },
  { id: "t8", question: "Which sorting algorithm has the best average-case time complexity?", options: ["Bubble Sort", "Quick Sort", "Insertion Sort", "Selection Sort"], correctIndex: 1, category: "technology", difficulty: "expert" },
  { id: "t9", question: "What is the maximum value of a 32-bit signed integer?", options: ["2,147,483,647", "4,294,967,295", "1,073,741,824", "65,535"], correctIndex: 0, category: "technology", difficulty: "expert" },
  { id: "t10", question: "Which protocol operates at the transport layer of the OSI model?", options: ["HTTP", "IP", "TCP", "ARP"], correctIndex: 2, category: "technology", difficulty: "expert" },

  // Science
  { id: "s1", question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], correctIndex: 2, category: "science", difficulty: "foundational" },
  { id: "s2", question: "What planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correctIndex: 1, category: "science", difficulty: "foundational" },
  { id: "s3", question: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Apparatus"], correctIndex: 2, category: "science", difficulty: "foundational" },
  { id: "s4", question: "What is the speed of light in vacuum (approx)?", options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "1,000,000 km/s"], correctIndex: 0, category: "science", difficulty: "intermediate" },
  { id: "s5", question: "Which element has the atomic number 6?", options: ["Nitrogen", "Oxygen", "Carbon", "Boron"], correctIndex: 2, category: "science", difficulty: "intermediate" },
  { id: "s6", question: "What force keeps planets in orbit around the sun?", options: ["Electromagnetic", "Nuclear", "Gravity", "Friction"], correctIndex: 2, category: "science", difficulty: "foundational" },
  { id: "s7", question: "What is the Heisenberg Uncertainty Principle about?", options: ["Energy conservation", "Position and momentum", "Wave-particle duality", "Quantum entanglement"], correctIndex: 1, category: "science", difficulty: "expert" },
  { id: "s8", question: "Which vitamin is produced when skin is exposed to sunlight?", options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], correctIndex: 3, category: "science", difficulty: "intermediate" },
  { id: "s9", question: "What is the most abundant gas in Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], correctIndex: 2, category: "science", difficulty: "foundational" },
  { id: "s10", question: "What is Schrödinger's equation used for?", options: ["Thermodynamics", "Quantum mechanics", "Fluid dynamics", "Electromagnetism"], correctIndex: 1, category: "science", difficulty: "expert" },

  // General Knowledge
  { id: "g1", question: "Which country has the largest population?", options: ["USA", "India", "China", "Indonesia"], correctIndex: 1, category: "general", difficulty: "foundational" },
  { id: "g2", question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Brisbane"], correctIndex: 2, category: "general", difficulty: "intermediate" },
  { id: "g3", question: "How many continents are there?", options: ["5", "6", "7", "8"], correctIndex: 2, category: "general", difficulty: "foundational" },
  { id: "g4", question: "What currency is used in Japan?", options: ["Yuan", "Won", "Yen", "Ringgit"], correctIndex: 2, category: "general", difficulty: "foundational" },
  { id: "g5", question: "Which organ in the human body is the largest?", options: ["Liver", "Brain", "Skin", "Heart"], correctIndex: 2, category: "general", difficulty: "intermediate" },
  { id: "g6", question: "What is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], correctIndex: 1, category: "general", difficulty: "intermediate" },
  { id: "g7", question: "Which language has the most native speakers?", options: ["English", "Hindi", "Mandarin Chinese", "Spanish"], correctIndex: 2, category: "general", difficulty: "intermediate" },
  { id: "g8", question: "How many bones are in the adult human body?", options: ["186", "206", "226", "256"], correctIndex: 1, category: "general", difficulty: "expert" },
  { id: "g9", question: "What is the smallest country in the world by area?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], correctIndex: 1, category: "general", difficulty: "expert" },
  { id: "g10", question: "What year was the United Nations founded?", options: ["1940", "1945", "1950", "1955"], correctIndex: 1, category: "general", difficulty: "expert" },

  // History
  { id: "h1", question: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], correctIndex: 2, category: "history", difficulty: "foundational" },
  { id: "h2", question: "Who was the first President of the United States?", options: ["John Adams", "Thomas Jefferson", "George Washington", "Benjamin Franklin"], correctIndex: 2, category: "history", difficulty: "foundational" },
  { id: "h3", question: "Which ancient civilization built the pyramids of Giza?", options: ["Romans", "Greeks", "Egyptians", "Persians"], correctIndex: 2, category: "history", difficulty: "foundational" },
  { id: "h4", question: "What was the Berlin Wall's fall year?", options: ["1987", "1988", "1989", "1990"], correctIndex: 2, category: "history", difficulty: "intermediate" },
  { id: "h5", question: "Who discovered America in 1492?", options: ["Vasco da Gama", "Christopher Columbus", "Ferdinand Magellan", "Marco Polo"], correctIndex: 1, category: "history", difficulty: "foundational" },
  { id: "h6", question: "Which empire was ruled by Genghis Khan?", options: ["Ottoman", "Roman", "Mongol", "Persian"], correctIndex: 2, category: "history", difficulty: "intermediate" },
  { id: "h7", question: "The Renaissance began in which country?", options: ["France", "England", "Italy", "Spain"], correctIndex: 2, category: "history", difficulty: "intermediate" },
  { id: "h8", question: "What treaty ended World War I?", options: ["Treaty of Paris", "Treaty of Versailles", "Treaty of Ghent", "Treaty of Tordesillas"], correctIndex: 1, category: "history", difficulty: "expert" },
  { id: "h9", question: "Who was the last Pharaoh of Egypt?", options: ["Nefertiti", "Cleopatra VII", "Hatshepsut", "Ramesses II"], correctIndex: 1, category: "history", difficulty: "expert" },
  { id: "h10", question: "In what year was the Magna Carta signed?", options: ["1066", "1215", "1453", "1776"], correctIndex: 1, category: "history", difficulty: "expert" },
];

export function getQuestions(category: Category, difficulty: Difficulty, count = 10): Question[] {
  const filtered = allQuestions.filter(q => q.category === category && q.difficulty === difficulty);
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  // If not enough in exact difficulty, pad with nearby
  if (shuffled.length >= count) return shuffled.slice(0, count);
  const extra = allQuestions.filter(q => q.category === category && q.difficulty !== difficulty).sort(() => Math.random() - 0.5);
  return [...shuffled, ...extra].slice(0, count);
}
