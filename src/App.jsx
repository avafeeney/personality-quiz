import { UserProvider } from "./assets/components/UserContext";
import { Header } from "./assets/components/Header";
import Question from "./assets/components/Question";
import Results from "./assets/components/Results";
import UserForm from "./assets/components/UserForm";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { fetchArtwork } from "./fetch-api";
import './styles.css';

export function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [userName, setUserName] = useState("");
  const [element, setElement] = useState("");
  const [artwork, setArtwork] = useState(null);
  const [objectId, setObjectId] = useState(null);

  const questions = [
    { question: "What's your favorite color?", options: ["Red 🔴", "Blue 🔵", "Green 🟢", "Yellow 🟡"] },
    { question: "Choose a pet:", options: ["Dog 🐶", "Cat 🐱", "Fish 🐟", "Bird 🐦"] },
    { question: "Pick a vacation spot:", options: ["Beach 🏖️", "Mountains 🏔️", "City 🌆", "Countryside 🌄"] },
    { question: "What's your ideal weekend activity?", options: ["Hiking 🥾", "Reading 📚", "Cooking 🍳", "Gaming 🎮"] }
  ];

  const elements = {
    "Red 🔴": "Fire", "Blue 🔵": "Water", "Green 🟢": "Earth", "Yellow 🟡": "Air",
    "Dog 🐶": "Earth", "Cat 🐱": "Fire", "Fish 🐟": "Water", "Bird 🐦": "Air",
    "Beach 🏖️": "Water", "Mountains 🏔️": "Earth", "City 🌆": "Fire", "Countryside 🌄": "Air",
    "Hiking 🥾": "Earth", "Reading 📚": "Air", "Cooking 🍳": "Fire", "Gaming 🎮": "Water"
  };

  function handleAnswer(answer) {
    setAnswers([...answers, answer]);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };
  
  function handleUserFormSubmit(name) {
    setUserName(name);
  };

  useEffect(() => {
    if (currentQuestionIndex !== questions.length) return;

    const counts = { Fire: 0, Water: 0, Earth: 0, Air: 0 };
    answers.forEach(answer => {
      const elem = elements[answer];
      if (elem) counts[elem]++;
    });

    const resultElement = Object.entries(counts).reduce(
      (max, curr) => (curr[1] > max[1] ? curr : max)
    )[0];

    setElement(resultElement);

    let id;
    if (resultElement === "Fire") id = 436535;
    else if (resultElement === "Water") id = 437853;
    else if (resultElement === "Earth") id = 459123;
    else if (resultElement === "Air") id = 436121;

    setObjectId(id);
  }, [currentQuestionIndex, answers]);

  // Fetch artwork when objectId changes
  useEffect(() => {
    if (!objectId) return;

    async function loadArtwork() {
      try {
        const result = await fetchArtwork(objectId);
        console.log(result);
        setArtwork(result);
      } catch (err) {
        console.error(err);
      }
    }

    loadArtwork();
  }, [objectId]);

  function onReset() {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setElement("");
    setArtwork(null);
    setObjectId(null);
    setUserName("");
  }

  return (
    <UserProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<UserForm onSubmit={handleUserFormSubmit} />} />
          <Route
            path="/quiz"
            element={
              currentQuestionIndex < questions.length ? (
                <Question
                  question={questions[currentQuestionIndex].question}
                  options={questions[currentQuestionIndex].options}
                  onAnswer={handleAnswer}
                />
              ) : (
                <div className="centered">
                <Results element={element} artwork={artwork} />
                <button onClick={onReset}>Retake Quiz</button>
                </div>
              )
            }
          />
        </Routes>
      </Router>
    </UserProvider>
  );
}
