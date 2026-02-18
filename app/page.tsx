"use client";
import { useState } from "react";

export default function Home() {
  const [favNY, setFavNY] = useState(false);
  const [favSF, setFavSF] = useState(false);

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-6">
      
      <div className="flex flex-col md:flex-row gap-12">

        {/* ================= NEW YORK ================= */}
        <div className="w-80 h-[520px] bg-white p-3 rounded-[40px] shadow-2xl">
          
          <div className="relative w-full h-full rounded-[32px] overflow-hidden">
            
            {/* Imagen subida */}
            <img
              src="/newyork.png"
              alt="New York"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Botón favorito */}
            <button
              onClick={() => setFavNY(!favNY)}
              className="absolute top-5 right-5 bg-white/70 p-2 rounded-full shadow"
            >
              {favNY ? "❤️" : "🤍"}
            </button>

            {/* Degradado MUY suave y abajo */}
            <div className="absolute bottom-0 w-full h-36
                            bg-gradient-to-t
                            from-black/20
                            via-black/10
                            to-transparent">
            </div>

            {/* Contenido */}
            <div className="absolute bottom-0 p-6 text-white w-full flex flex-col gap-2">
              <h2 className="text-2xl font-bold">New York</h2>
              <p className="text-sm opacity-90">Economy</p>

              <div className="flex gap-4 text-sm opacity-90">
                <span>✈ from $120</span>
                <span>JFK</span>
              </div>

              <button className="mt-3 bg-white text-black py-3 rounded-full font-semibold shadow-md">
                Search flight
              </button>
            </div>

          </div>
        </div>



        {/* ================= SAN FRANCISCO ================= */}
        <div className="w-80 h-[520px] bg-white p-3 rounded-[40px] shadow-2xl">
          
          <div className="relative w-full h-full bg-white rounded-[32px] flex flex-col">

            {/* Imagen grande ocupando mejor el marco */}
            <img
              src="https://plus.unsplash.com/premium_photo-1673002094407-a72547fa791a?fm=jpg&q=60&w=3000&auto=format&fit=crop"
              alt="San Francisco"
              className="rounded-[28px] h-[60%] w-full object-cover"
            />

            {/* Texto más pegado */}
            <div className="flex flex-col gap-1 mt-3 px-3">
              <h2 className="text-xl font-bold text-gray-800">
                San Francisco
              </h2>
              <p className="text-sm text-gray-500">
                Premium economy
              </p>

              <div className="flex gap-4 text-sm text-gray-600">
                <span>✈ from $240</span>
                <span>SFO</span>
              </div>
            </div>

            {/* Botón y corazón alineados */}
            <div className="flex items-center justify-between mt-auto px-3 pb-4">
              <button className="flex-1 bg-black text-white py-3 rounded-full font-semibold">
                Search flight
              </button>

              <button
                onClick={() => setFavSF(!favSF)}
                className="ml-3 bg-gray-100 p-3 rounded-full shadow"
              >
                {favSF ? "❤️" : "🤍"}
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
