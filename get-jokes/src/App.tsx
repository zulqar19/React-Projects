import { useEffect, useState } from "react";
import "./App.css";

function App() {
  interface Joke {
    id: number;
    content: string;
    categories: string[];
  }

  const [jokes, setJokes] = useState<Joke[]>([]);
  const [currentJoke, setCurrentJoke] = useState<Joke | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFlipped, setIsFlipped] = useState(false);

  function getRandomNumber() {
    return Math.floor(Math.random() * jokes.length);
  }

  useEffect(() => {
    const fetchdata = async () => {
      const url =
        "https://api.freeapi.app/api/v1/public/randomjokes?limit=10&query=science&inc=categories%252Cid%252Ccontent&page=1";
      const options = {
        method: "GET",
        headers: { accept: "application/json" },
      };
      try {
        const response = await fetch(url, options);
        const data = await response.json();
        setJokes(data.data.data);
        setCurrentJoke(data.data.data[0]);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    fetchdata();
  }, []);

  const handleGetJokes = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentJoke(jokes[getRandomNumber()]);
      setIsFlipped(true);
    }, 300);
  };

  return (
    <div className="app-container">
      {/* Background decoration */}
      <div className="background-decoration">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Main content */}
      <div className="content">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p className="loading-text">Loading jokes...</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <header className="header">
              <div className="header-content">
                <h1 className="main-title">
                  😂 <span className="title-highlight"></span> Joke Generator
                </h1>
                <p className="subtitle">
                  Get a laugh with random science jokes
                </p>
              </div>
            </header>

            {/* Main card */}
            <div className="card-container">
              <div
                className={`joke-card ${isFlipped ? "flipped" : ""}`}
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <div className="card-content">
                  <div className="joke-text">
                    {currentJoke?.content || "No joke available"}
                  </div>
                  {currentJoke?.categories &&
                    currentJoke.categories.length > 0 && (
                      <div className="categories">
                        {currentJoke.categories.map((cat, index) => (
                          <span key={index} className="category-tag">
                            #{cat}
                          </span>
                        ))}
                      </div>
                    )}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="button-group">
              <button className="btn btn-primary" onClick={handleGetJokes}>
                <span className="btn-icon">🎲</span>
                Next Joke
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <span className="btn-icon">👀</span>
                {isFlipped ? "Hide" : "Show"} Details
              </button>
            </div>

            {/* Footer stats */}
            <div className="footer-stats">
              <p className="stat-text">
                Jokes loaded:{" "}
                <span className="stat-number">{jokes.length}</span>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
