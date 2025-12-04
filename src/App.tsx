import BentoContainer from "./components/BentoContainer";

function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <BentoContainer />
      <div className="text-xs text-gray-600">
        Challenge by{" "}
        <a href="https://www.frontendmentor.io?ref=challenge">
          Frontend Mentor
        </a>
        . Coded by <a href="#">Maiger</a>.
      </div>
    </div>
  );
}

export default App;
