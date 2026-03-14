import Gallery from "./components/Gallery";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 px-4">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-center py-6 uppercase tracking-wider">
          Photo Gallery
        </h1>

        <Gallery />

      </div>

    </div>
  );
}

export default App;