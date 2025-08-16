import React, { useEffect, useState } from "react";
import './QuoteGenerator.css'

const QuoteGenerator = () => {
  const quotes = [
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    "Do something today that your future self will thank you for.",
    "Dream big and dare to fail.",
    "The harder you work for something, the greater you'll feel when you achieve it.",
    "Don't watch the clock; do what it does. Keep going.",
  ];
  const [currentQuote, setCurrentQuote] = useState("");
  const [quoteIndex, setQuoteIndex] = useState(null);
  //   console.log(quotes);

  useEffect(() => {
    setCurrentQuote(quotes[0]);
    setQuoteIndex(0);
  }, []);
  //   console.log(quoteIndex);
  const getNewRandomQuote = () => {
    let newQuote;
    do {
      newQuote = Math.floor(Math.random() * quotes.length);
    } while (newQuote === quoteIndex && quotes.length > 1);

    setCurrentQuote(quotes[newQuote]);
    setQuoteIndex(newQuote);
  };

  return (
  <div className="body-Container">
    <h3>Quote Generator</h3>
    <div className="card">
      <p className="quote-Text">{currentQuote}</p>
    </div>
    <div className="card-Info">
      <p>Total number of quotes available: {quotes.length}</p>
      <button onClick={getNewRandomQuote}>New Quote</button>
    </div>
  </div>
  );
};

export default QuoteGenerator;
