import { useState } from "react";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const cars = [
    {
      id: 1,
      name: "BMW X5",
      price: "25,000€",
      image:
        "https://images.classic.com/vehicles/2dd969d290bd9d211a424a6cf2f5fb10f003b65f.jpg?auto=format&fit=crop&w=600&h=384",
    },
    {
      id: 2,
      name: "Audi A4",
      price: "18,000€",
      image:
        "https://media.merrjep.al/Image/d792af1190744e2f81ef74c7a406dd6c/20230912/false/False/1280/1024/audi-a4-2018.jpeg?noLogo=true",
    },
    {
      id: 3,
      name: "Mercedes C-Class",
      price: "22,500€",
      image: "https://carwow-uk-wp-3.imgix.net/C-Class_126_3.jpg",
    },
    {
      id: 4,
      name: "Volkswagen Golf",
      price: "12,000€",
      image:
        "https://www.auto-data.net/images/f38/Volkswagen-Golf-VI-5-door.jpg",
    },
  ];

  const filteredCars = cars.filter((car) =>
    car.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="font-sans bg-gray-100 min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-blue-700 text-white p-6 shadow-md">
        <h1 className="text-3xl font-bold text-center">Shitje Makinash</h1>
      </header>

      {/* Kërkimi */}
      <div className="p-6 flex justify-center">
        <input
          type="text"
          placeholder="Kërko makinë..."
          className="border border-gray-300 rounded-full p-2 px-4 w-full max-w-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Lista e makinave */}
      <main className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6 flex-grow">
        {filteredCars.length > 0 ? (
          filteredCars.map((car) => (
            <div
              key={car.id}
              className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition duration-300 cursor-pointer flex flex-col items-center"
            >
              {/* Container për imazhin */}
              <div className="w-40 h-28 overflow-hidden rounded-md mt-4">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 text-center flex flex-col items-center">
                <h2 className="text-lg font-semibold">{car.name}</h2>
                <p className="text-gray-500 mt-1">{car.price}</p>
                <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-800 transition">
                  Bli Tani
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 text-lg mt-10">
            Nuk u gjet asnjë makinë.
          </p>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-blue-700 text-white p-4 text-center mt-auto">
        <p>© 2025 Shitje Makinash</p>
      </footer>
    </div>
  );
}

export default App;


