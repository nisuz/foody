import Header from "../components/Header";

// Custom component for the pulsing dots animation
const PulsingDotsLoader = () => (
  <div className="flex items-center justify-center space-x-2 p-4">
    {[0, 0.2, 0.4].map((delay, index) => (
      <div
        key={index}
        className="w-3 h-3 rounded-full bg-indigo-400"
        // Applying the bounce animation with a custom delay
        style={{ animation: 'bounce 1.4s infinite ease-in-out both', animationDelay: `${delay}s` }}
      ></div>
    ))}
  </div>
);

// Define the custom bounce keyframes using a style tag,
// as keyframes are not natively supported by Tailwind classes alone.
const GlobalStyles = () => (
  <style>
    {`
      @keyframes bounce {
        0%, 80%, 100% {
          transform: translateY(0);
        }
        40% {
          transform: translateY(-8px);
        }
      }
    `}
  </style>
);


const App = () => {
  return (
    // <>
    //   <GlobalStyles />
    //   {/* Container to center content vertically and horizontally */}
      <div className="flex items-center justify-center min-h-screen">
    {/* //     <PulsingDotsLoader /> */}
    <Header />
     </div>
    // </>
    
  );
};

export default App;