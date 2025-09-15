// // import React from "react";

// // const Hero = () => {
// //   return (
// //     <div className="w-full h-[70vh] md:h-screen bg-center bg-cover bg-no-repeat bg-[url('/airplane.jpg')]">
// //       <div className="flex items-center justify-center h-full bg-black/40 px-3">
// //         <div className="backdrop-blur-xl rounded-2xl w-full max-w-6xl shadow shadow-blue-400">
// //           <div className="grid grid-cols-2 md:grid-cols-6 border-b border-gray-200">
// //             {[
// //               "Chipta sotib olish",
// //               "Ro'yxatdan o'tish",
// //               "Lounge",
// //               "Mehmonxonani bron qilish",
// //               "Avtomobil buyurtmasi",
// //               "Sug'urta",
// //             ].map((item, i) => (
// //               <button
// //                 key={i}
// //                 className="p-2 text-sm md:text-base font-medium hover:bg-blue-500 transition"
// //               >
// //                 {item}
// //               </button>
// //             ))}
// //           </div>

// //           <div className="p-4 space-y-4">
// //             <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
// //               <div className="flex items-center gap-2">
// //                 <input type="checkbox" className="toggle toggle-primary" />
// //                 <span className="font-bold">Borish va qaytish</span>
// //               </div>

// //               <ul className="flex flex-wrap gap-4 text-sm">
// //                 <li className="flex items-center gap-1 font-bold cursor-pointer text-white hover:text-blue-500">

// //                   <div className="inline-grid *:[grid-area:1/1]">
// //                     <div className="status status-success animate-ping"></div>
// //                     <div className="status status-success"></div>
// //                   </div>{" "}
// //                   Promokodlar
// //                 </li>
// //                 <li className="flex items-center gap-1 font-bold cursor-pointer text-white hover:text-blue-500">
// //                   <div className="inline-grid *:[grid-area:1/1]">
// //                     <div className="status status-primary animate-ping"></div>
// //                     <div className="status status-primary"></div>
// //                   </div>{" "}
// //                   Marshrut yaratish
// //                 </li>
// //                 <li className="flex items-center gap-1  font-bold cursor-pointer text-white hover:text-blue-500">
// //                    <div className="inline-grid *:[grid-area:1/1]">
// //                     <div className="status status-error animate-ping"></div>
// //                     <div className="status status-error"></div>
// //                   </div>{" "}
// //                   Aviachiptani qayta rasmiylashtirish
// //                 </li>
// //                 <li className="flex items-center gap-1  font-bold cursor-pointer text-white hover:text-blue-500">
// //                    <div className="inline-grid *:[grid-area:1/1]">
// //                     <div className="status status-info animate-ping"></div>
// //                     <div className="status status-info"></div>
// //                   </div>{" "}
// //                   Sovrinli aviachipta
// //                 </li>
// //                 <li className="flex items-center gap-1  font-bold cursor-pointer text-white hover:text-blue-500">
// //                    <div className="inline-grid *:[grid-area:1/1]">
// //                     <div className="status status-warning animate-ping"></div>
// //                     <div className="status status-warning"></div>
// //                   </div>{" "}
// //                   Ijtimoiy imtiyozlar
// //                 </li>
// //               </ul>
// //             </div>

// //             <form className="grid grid-cols-2 md:grid-cols-6 gap-3">
// //               <input
// //                 type="text"
// //                 placeholder="Qayerdan"
// //                 className="border border-gray-300 rounded-md px-3 py-2 focus:ring focus:ring-blue-400"
// //               />
// //               <input
// //                 type="text"
// //                 placeholder="Qayerga"
// //                 className="border border-gray-300 rounded-md px-3 py-2 focus:ring focus:ring-blue-400"
// //               />
// //               <input
// //                 type="date"
// //                 className="border border-gray-300 rounded-md px-3 py-2 focus:ring focus:ring-blue-400"
// //               />
// //               <input
// //                 type="number"
// //                 placeholder="Yo'lovchilar"
// //                 className="border border-gray-300 rounded-md px-3 py-2 focus:ring focus:ring-blue-400"
// //               />
// //               <select className="border border-gray-300 rounded-md px-3 py-2 focus:ring focus:ring-blue-400">
// //                 <option className="bg-blue-400">Valyuta</option>
// //                 <option className="bg-blue-400">UZS</option>
// //                 <option className="bg-blue-400">USD</option>
// //                 <option className="bg-blue-400">EUR</option>
// //               </select>
// //               <button className="bg-blue-600 text-white rounded-md px-3 py-2 font-semibold hover:bg-blue-700 transition">
// //                 Chipta olish
// //               </button>
// //             </form>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Hero;




// import React, { useState } from "react";
// import "./Hero.css";

// const Hero = () => {
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [date, setDate] = useState("");
//   const [passengers, setPassengers] = useState(1);
//   const [results, setResults] = useState([]);

//   const flights = [
//     { id: 1, airline: "Uzbekistan Airways", time: "09:30", price: "1 200 000 UZS" },
//     { id: 2, airline: "Turkish Airlines", time: "13:45", price: "4 500 000 UZS" },
//     { id: 3, airline: "Aeroflot", time: "20:15", price: "3 100 000 UZS" },
//   ];

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (from && to && date && passengers > 0) {
//       setResults(flights);
//     } else {
//       alert("Iltimos, barcha maydonlarni to‘ldiring!");
//     }
//   };

//   const handleBuy = (flight) => {
//     alert(
//       `${from} ➝ ${to}\nSana: ${date}\nYo'lovchilar: ${passengers}\n${flight.airline} samolyotidan chipta sotib oldingiz ✅`
//     );
//   };

//   return (
//     <div className="w-full h-[70vh] md:h-screen bg-center bg-cover bg-no-repeat bg-[url('/airplane.jpg')]">
//       {/* Sarlavha */}
//       <div className="absolute top-20 left-0 w-full flex justify-center px-4 text-center">
//         <h1 className="text-white text-2xl md:text-4xl font-bold drop-shadow-lg leading-snug">
//           Arzon aviachiptalarni bu yerdan xarid qiling ✈️
//           <br className="hidden sm:block" />
//           <span className="text-blue-300">Aviachiptalar • Mehmonxonalar • Uyo-buyo • Saralanganlar</span>
//         </h1>
//       </div>

//       {/* Qidiruv va natijalar */}
//       <div className="flex items-center justify-center h-full bg-black/40 px-3">
//         <div className="backdrop-blur-xl rounded-2xl w-full max-w-5xl shadow shadow-blue-400 p-6 mt-28 md:mt-0">
//           {/* FORM */}
//           <form
//             onSubmit={handleSearch}
//             className="grid grid-cols-2 md:grid-cols-6 gap-3"
//           >
//             <input
//               type="text"
//               placeholder="Qayerdan"
//               value={from}
//               onChange={(e) => setFrom(e.target.value)}
//               className="border border-gray-300 rounded-md px-3 py-2"
//             />
//             <input
//               type="text"
//               placeholder="Qayerga"
//               value={to}
//               onChange={(e) => setTo(e.target.value)}
//               className="border border-gray-300 rounded-md px-3 py-2"
//             />
//             <input
//               type="date"
//               value={date}
//               onChange={(e) => setDate(e.target.value)}
//               className="border border-gray-300 rounded-md px-3 py-2"
//             />
//             <input
//               type="number"
//               min="1"
//               value={passengers}
//               onChange={(e) => setPassengers(e.target.value)}
//               placeholder="Yo'lovchilar"
//               className="border border-gray-300 rounded-md px-3 py-2"
//             />
//             <select className="lng border border-gray-300 rounded-md px-3 py-2">
//               <option>UZS</option>
//               <option>USD</option>
//               <option>EUR</option>
//             </select>
//             <button
//               type="submit"
//               className="bg-blue-600 text-white rounded-md px-3 py-2 font-semibold hover:bg-blue-700 transition"
//             >
//               Chipta olish
//             </button>
//           </form>

//           {/* RESULTS */}
//           {results.length > 0 && (
//             <div className="mt-6 space-y-4">
//               <h2 className="text-lg font-bold text-white">Natijalar:</h2>
//               {results.map((flight) => (
//                 <div
//                   key={flight.id}
//                   className="item_div flex justify-between items-center  p-3 rounded-md shadow"
//                 >
//                   <div>
//                     ✈️ {flight.airline} <br />
//                     ⏰ {flight.time} | 💰 {flight.price}
//                   </div>
//                   <button
//                     onClick={() => handleBuy(flight)}
//                     className="item_btn"
//                   >
//                     Sotib olish
//                   </button>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Hero;





import React, { useState } from "react";
import "./Hero.css";
import LoginModal from "./LoginModal"; // Login modalni chaqiramiz

const Hero = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [results, setResults] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // foydalanuvchi holati
  const [showLogin, setShowLogin] = useState(false); // login oynasi ochiqmi

  const flights = [
    { id: 1, airline: "Uzbekistan Airways", time: "09:30", price: "1 200 000 UZS" },
    { id: 2, airline: "Turkish Airlines", time: "13:45", price: "4 500 000 UZS" },
    { id: 3, airline: "Aeroflot", time: "20:15", price: "3 100 000 UZS" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (from && to && date && passengers > 0) {
      setResults(flights);
    } else {
      alert("Iltimos, barcha maydonlarni to‘ldiring!");
    }
  };

  const handleBuy = (flight) => {
    if (!isLoggedIn) {
      setShowLogin(true); // login bo‘lmagan bo‘lsa → login ochiladi
      return;
    }

    alert(
      `${from} ➝ ${to}\nSana: ${date}\nYo'lovchilar: ${passengers}\n${flight.airline} samolyotidan chipta sotib oldingiz ✅`
    );
  };

  return (
    <div className="relative w-full h-[70vh] md:h-screen bg-center bg-cover bg-no-repeat bg-[url('/airplane.jpg')]">
      {/* Sarlavha */}
      <div className="absolute top-20 left-0 w-full flex justify-center px-4 text-center">
        <h1 className="text-white text-2xl md:text-4xl font-bold drop-shadow-lg leading-snug">
          Arzon aviachiptalarni bu yerdan xarid qiling ✈️
          <br className="hidden sm:block" />
          <span className="text-blue-300">
            Aviachiptalar • Mehmonxonalar • Uyo-buyo • Saralanganlar
          </span>
        </h1>
      </div>

      {/* Qidiruv va natijalar */}
      <div className="flex items-center justify-center h-full bg-black/40 px-3">
        <div className="backdrop-blur-xl rounded-2xl w-full max-w-5xl shadow shadow-blue-400 p-6 mt-28 md:mt-0">
          {/* FORM */}
          <form onSubmit={handleSearch} className="grid grid-cols-2 md:grid-cols-6 gap-3">
            <input
              type="text"
              placeholder="Qayerdan"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2"
            />
            <input
              type="text"
              placeholder="Qayerga"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2"
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2"
            />
            <input
              type="number"
              min="1"
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              placeholder="Yo'lovchilar"
              className="border border-gray-300 rounded-md px-3 py-2"
            />
            <select className="lng border border-gray-300 rounded-md px-3 py-2">
              <option>UZS</option>
              <option>USD</option>
              <option>EUR</option>
            </select>
            <button
              type="submit"
              className="bg-blue-600 text-white rounded-md px-3 py-2 font-semibold hover:bg-blue-700 transition"
            >
              Chipta olish
            </button>
          </form>

          {/* RESULTS */}
          {results.length > 0 && (
            <div className="mt-6 space-y-4">
              <h2 className="text-lg font-bold text-white">Natijalar:</h2>
              {results.map((flight) => (
                <div
                  key={flight.id}
                  className="item_div flex justify-between items-center p-3 rounded-md shadow bg-white"
                >
                  <div>
                    ✈️ {flight.airline} <br />
                    ⏰ {flight.time} | 💰 {flight.price}
                  </div>
                  <button onClick={() => handleBuy(flight)} className="item_btn">
                    Sotib olish
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* LOGIN MODAL */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLogin={() => {
            setIsLoggedIn(true);
            setShowLogin(false);
          }}
        />
      )}
    </div>
  );
};

export default Hero;
