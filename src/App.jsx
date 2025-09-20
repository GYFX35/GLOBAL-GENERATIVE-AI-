import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import TextGenerator from './components/TextGenerator';

function Home() {
  return (
    <div>
      <header className="App-header">
        <h1>Global AI Utilities</h1>
        <p>A collection of useful AI-powered tools.</p>
      </header>
      <main>
        <h2>Utilities</h2>
        <div className="utilities-grid">
          <div className="utility-card">
            <Link to="/text-generator">
              <h3>Text Generation</h3>
              <p>Generate text based on a prompt.</p>
            </Link>
          </div>
          <div className="utility-card">
            <h3>Utility 2</h3>
            <p>Coming soon...</p>
          </div>
          <div className="utility-card">
            <h3>Utility 3</h3>
            <p>Coming soon...</p>
          </div>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/text-generator" element={<TextGenerator />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
