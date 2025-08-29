import React, { useState, useEffect } from 'react';

const App = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [location, setLocation] = useState('');
  const [mood, setMood] = useState('');
  const [recommendations, setRecommendations] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Use useEffect to apply the 'dark' class to the body element
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  const handleGetRecommendations = async () => {
    setLoading(true);
    setError(null);
    setRecommendations('');

    if (!location || !mood) {
      setError('Please enter a location and your mood to get recommendations.');
      setLoading(false);
      return;
    }

    try {
      // Placeholder for Gemini API call
      // The payload for the API request
      const payload = {
        contents: [{
          parts: [{ text: `Generate a short travel recommendation for a trip to ${location} with a ${mood} mood.` }]
        }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              recommendation: { type: "STRING" }
            }
          }
        }
      };
      
      const apiKey = ""; // Leave this as an empty string. Canvas will automatically provide it.
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`API call failed with status: ${response.status}`);
      }

      const result = await response.json();
      const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      const parsedJson = JSON.parse(text);

      if (parsedJson?.recommendation) {
        setRecommendations(parsedJson.recommendation);
      } else {
        throw new Error('Invalid response format from API');
      }

    } catch (err) {
      console.error(err);
      setError('Failed to get recommendations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-sans antialiased text-foreground bg-background">
      <style>
        {`
          body.dark {
            --tw-bg-opacity: 1;
            background-color: rgb(24 24 27 / var(--tw-bg-opacity));
            --tw-text-opacity: 1;
            color: rgb(228 228 231 / var(--tw-text-opacity));
          }

          .dark .dark\\:shadow-sm {
            box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
          }
          .dark .dark\\:shadow-gray-700 {
            --tw-shadow-color: #374151;
            --tw-shadow: var(--tw-shadow-colored);
          }

          .dark .dark\\:bg-gray-700 {
            --tw-bg-opacity: 1;
            background-color: rgb(55 65 81 / var(--tw-bg-opacity));
          }
        `}
      </style>
      <nav className="p-4 flex justify-between items-center shadow-md dark:shadow-sm dark:shadow-gray-700">
        <h2 className="text-2xl font-bold">WanderMind</h2>
        <ul className="flex space-x-4">
          <li><button className="bg-transparent hover:bg-muted/50 text-foreground px-4 py-2 rounded-lg transition-colors">Home</button></li>
          <li><button className="bg-transparent hover:bg-muted/50 text-foreground px-4 py-2 rounded-lg transition-colors">Weather & Crowd</button></li>
          <li><button className="bg-transparent hover:bg-muted/50 text-foreground px-4 py-2 rounded-lg transition-colors">Attractions</button></li>
          <li><button className="bg-transparent hover:bg-muted/50 text-foreground px-4 py-2 rounded-lg transition-colors">Itinerary</button></li>
        </ul>
        <div className="flex items-center space-x-2">
          <label htmlFor="dark-mode" className="text-sm font-medium leading-none">Dark Mode</label>
          <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
            <input
              type="checkbox"
              name="dark-mode"
              id="dark-mode"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
              className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0"
            />
            <label htmlFor="dark-mode" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer dark:bg-gray-700"></label>
          </div>
        </div>
      </nav>
      <main className="container mx-auto p-4">
        <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
          <div className="relative w-full h-80 rounded-xl overflow-hidden mb-8">
            <img src="https://placehold.co/1200x800/222222/cccccc?text=WanderMind" alt="WanderMind Banner" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-black/50">
              <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">WanderMind</h1>
              <p className="text-lg text-white max-w-2xl drop-shadow-md">
                Your personalized travel planner with real-time recommendations, weather/crowd-awareness, and voice commands.
              </p>
              <div className="flex flex-col space-y-4 w-full max-w-sm mt-6">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Enter a location (e.g., London)"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  <button className="bg-primary text-primary-foreground hover:bg-primary/90 p-2 rounded-md transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m6-1.5v-3.75m0-1.5V6a6 6 0 0 0-6-6v3.75m6 1.5v-3.75m-6-7.5v3.75m0 3.75V15a6 6 0 0 0 6-6V7.5M12 18.75v3.75" />
                    </svg>
                  </button>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Enter your mood (e.g., relaxed, adventurous)"
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  <button className="bg-primary text-primary-foreground hover:bg-primary/90 p-2 rounded-md transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m6-1.5v-3.75m0-1.5V6a6 6 0 0 0-6-6v3.75m6 1.5v-3.75m-6-7.5v3.75m0 3.75V15a6 6 0 0 0 6-6V7.5M12 18.75v3.75" />
                    </svg>
                  </button>
                </div>
                <button
                  onClick={handleGetRecommendations}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 py-2 rounded-md font-semibold transition-colors"
                  disabled={loading}
                >
                  {loading ? 'Getting Recommendations...' : 'Get Recommendations'}
                </button>
              </div>
              {error && (
                <div className="mt-4 p-4 rounded-md bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200">
                  {error}
                </div>
              )}
              {recommendations && (
                <div className="mt-4 p-4 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200">
                  <h4 className="text-lg font-semibold mb-2">Your Recommendation:</h4>
                  <p>{recommendations}</p>
                </div>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mb-8">
            <div className="card rounded-xl border bg-card text-card-foreground shadow-sm">
              <div className="p-6">
                <h3 className="text-2xl font-semibold leading-none tracking-tight">Real-time Recommendations</h3>
              </div>
              <div className="p-6 pt-0">
                <p className="text-sm text-muted-foreground">Get suggestions tailored to your preferences and current location.</p>
              </div>
            </div>
            <div className="card rounded-xl border bg-card text-card-foreground shadow-sm">
              <div className="p-6">
                <h3 className="text-2xl font-semibold leading-none tracking-tight">Weather & Crowd-Aware</h3>
              </div>
              <div className="p-6 pt-0">
                <p className="text-sm text-muted-foreground">The AI adjusts plans based on live weather and crowd data.</p>
              </div>
            </div>
            <div className="card rounded-xl border bg-card text-card-foreground shadow-sm">
              <div className="p-6">
                <h3 className="text-2xl font-semibold leading-none tracking-tight">Voice Commands</h3>
              </div>
              <div className="p-6 pt-0">
                <p className="text-sm text-muted-foreground">Use natural language to interact with your travel assistant.</p>
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-4">This project is a final year deliverable, showcasing modern web development and AI integration.</p>
        </div>
      </main>
    </div>
  );
};

export default App;
