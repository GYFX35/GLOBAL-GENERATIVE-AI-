import React, { useState } from 'react';

const responses = [
  "The sun is a star.",
  "The moon is a natural satellite.",
  "The earth is a planet.",
  "The universe is vast and mysterious.",
  "AI is a powerful tool for humanity.",
];

function TextGenerator() {
  const [prompt, setPrompt] = useState('');
  const [generatedText, setGeneratedText] = useState('');

  const handleGenerate = () => {
    // Simulate text generation by picking a random response
    const randomIndex = Math.floor(Math.random() * responses.length);
    setGeneratedText(responses[randomIndex]);
  };

  return (
    <div>
      <h2>Text Generation Utility</h2>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your prompt here..."
        rows="4"
        cols="50"
      />
      <br />
      <button onClick={handleGenerate}>Generate Text</button>
      {generatedText && (
        <div>
          <h3>Generated Text:</h3>
          <p>{generatedText}</p>
        </div>
      )}
    </div>
  );
}

export default TextGenerator;
