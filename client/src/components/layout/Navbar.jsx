export default function Navbar() {
    return (
      <nav className="fixed top-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="font-bold text-xl">
            Urban Kigali
          </h1>
  
          <div className="space-x-6">
            <a href="#journey">Journey</a>
            <a href="#problem">Problem</a>
            <a href="#solution">Solution</a>
            <a href="#prototype">Prototype</a>
          </div>
        </div>
      </nav>
    );
  }