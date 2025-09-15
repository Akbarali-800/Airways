import React, { useState } from "react";
import H1 from "../assets/h1.jpg";
import H2 from "../assets/h2.jpg";
import H3 from "../assets/h3.jpg";
import H4 from "../assets/h4.jpg";
import H5 from "../assets/h5.jpg";
import H6 from "../assets/h6.jpg";
import H7 from "../assets/h7.jpg";
import H8 from "../assets/h8.jpeg";
import H9 from "../assets/h9.jpg";
import H10 from "../assets/h10.jpg";
import H11 from "../assets/h11.jpg";
import H12 from "../assets/h12.jpg";

import "./Hotels.css";

const hotelsData = {
    Samarqand: [
        {
            name: "Hotel Maroqanda",
            price: "450 000 UZS/kecha",
            location: "Samarqand markazi",
            img: H1,
        },
        {
            name: "Volidam Hotel",
            price: "300 000 UZS/kecha",
            location: "Registon yaqinida",
            img: H4,
        },
    ],
    Toshkent: [
        {
            name: "Kohinur Plaza Hotel",
            price: "550 000 UZS/kecha",
            location: "Toshkent markazi",
            img: H2,
        },
        {
            name: "Hotel POLAR BEAR",
            price: "420 000 UZS/kecha",
            location: "Chilonzor tumani",
            img: H3,
        },
        {
            name: "Hotel X PLAZA",
            price: "420 000 UZS/kecha",
            location: "Chilonzor tumani",
            img: H12,
        },
    ],
    Fargona: [
        {
            name: "Asia Fergana Hotel",
            price: "400 000 UZS/kecha",
            location: "Farg‘ona markazi",
            img: H10,
        },
        {
            name: "Voyage Hotel",
            price: "350 000 UZS/kecha",
            location: "Marg‘ilon yaqinida",
            img: H11,
        },
        {
            name: "Fergana Hotel",
            price: "400 000 UZS/kecha",
            location: "Farg‘ona markazi",
            img: H1,
        },
        {
            name: "ZETA Hotel",
            price: "350 000 UZS/kecha",
            location: "Marg‘ilon yaqinida",
            img: H4,
        },
    ],
    Buxoro: [
        {
            name: "Hotel Hafsi Kabir",
            price: "370 000 UZS/kecha",
            location: "Lyabi Hovuz yaqinida",
            img: H9,
        },
        {
            name: "Old Bukhara Hotel",
            price: "420 000 UZS/kecha",
            location: "Ark qal’asi yaqinida",
            img: H2,
        },
    ],
    Andijon: [
        {
            name: "Andijon International Hotel",
            price: "380 000 UZS/kecha",
            location: "Andijon markazi",
            img: H1,
        },
        {
            name: "Elita Hotel",
            price: "340 000 UZS/kecha",
            location: "Shahar markazi",
            img: H8,
        },
    ],
    Namangan: [
        {
            name: "Orzu Hotel",
            price: "360 000 UZS/kecha",
            location: "Namangan markazi",
            img: H5,
        },
        {
            name: "Shedevr Plaza",
            price: "410 000 UZS/kecha",
            location: "Namangan shahar",
            img: H7,
        },
    ],
    Xorazm: [
        {
            name: "Hotel Khiva Palace",
            price: "390 000 UZS/kecha",
            location: "Ichan Qal’a yaqinida",
            img: H12,
        },
        {
            name: "Orient Star Khiva",
            price: "450 000 UZS/kecha",
            location: "Ichon Qal’a ichida",
            img: H6,
        },
    ],
    Surxondaryo: [
        {
            name: "Asson Hotel",
            price: "330 000 UZS/kecha",
            location: "Termiz markazi",
            img: H11,
        },
        {
            name: "Meridian Hotel",
            price: "370 000 UZS/kecha",
            location: "Termiz shahar",
            img: H12,
        },
    ],
    Qashqadaryo: [
        {
            name: "Karshi Hotel",
            price: "310 000 UZS/kecha",
            location: "Qarshi markazi",
            img: H1,
        },
        {
            name: "Grand Palace Karshi",
            price: "360 000 UZS/kecha",
            location: "Qarshi shahar",
            img: H11,
        },
    ],
    Jizzax: [
        {
            name: "Registon Hotel Jizzakh",
            price: "300 000 UZS/kecha",
            location: "Jizzax markazi",
            img: H10,
        },
        {
            name: "Bek Hotel Jizzax",
            price: "280 000 UZS/kecha",
            location: "Jizzax shahar",
            img: H2,
        },
    ],
    Sirdaryo: [
        {
            name: "Sirdaryo Plaza",
            price: "320 000 UZS/kecha",
            location: "Guliston shahar",
            img: H12,
        },
        {
            name: "Comfort Hotel Sirdaryo",
            price: "350 000 UZS/kecha",
            location: "Guliston markazi",
            img: H11,
        },
    ],
    Navoiy: [
        {
            name: "Zarafshan Grand Hotel",
            price: "400 000 UZS/kecha",
            location: "Navoiy shahar",
            img: H7,
        },
        {
            name: "Regal Palace Navoiy",
            price: "370 000 UZS/kecha",
            location: "Navoiy markazi",
            img: H9,
        },
    ],
};

const Hotels = () => {
    const [region, setRegion] = useState("");
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [guests, setGuests] = useState(1);
    const [results, setResults] = useState([]);
    const [error, setError] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();
        if (!region) {
            setError("❌ Iltimos, viloyat tanlang!");
            setResults([]);
            return;
        }
        setError("");
        if (hotelsData[region]) {
            setResults(hotelsData[region]);
        } else {
            setResults([]);
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-6">Eng yaxshi mehmonxona takliflari</h1>

            <form
                onSubmit={handleSearch}
                className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6"
            >
                {/* Viloyat select */}
                <div>
                    <select
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        className="border px-3 py-2 rounded-md w-full"
                    >
                        <option value="">Viloyat tanlang</option>
                        <option value="Samarqand">Samarqand</option>
                        <option value="Toshkent">Toshkent</option>
                        <option value="Buxoro">Buxoro</option>
                        <option value="Andijon">Andijon</option>
                        <option value="Fargona">Farg‘ona</option>
                        <option value="Namangan">Namangan</option>
                        <option value="Xorazm">Xorazm</option>
                        <option value="Surxondaryo">Surxondaryo</option>
                        <option value="Qashqadaryo">Qashqadaryo</option>
                        <option value="Jizzax">Jizzax</option>
                        <option value="Sirdaryo">Sirdaryo</option>
                        <option value="Navoiy">Navoiy</option>
                    </select>
                    {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
                </div>

                {/* Check-in */}
                <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="border px-3 py-2 rounded-md"
                />

                {/* Check-out */}
                <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="border px-3 py-2 rounded-md"
                />

                {/* Guests */}
                <input
                    type="number"
                    min="1"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    placeholder="Odam soni"
                    className="border px-3 py-2 rounded-md"
                />

                {/* Button */}
                <button
                    type="submit"
                    className="bg-blue-600 text-white rounded-md px-4 py-2 hover:bg-blue-700"
                >
                    Qidirish
                </button>
            </form>

            {/* Results */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.map((hotel, i) => (
                    <div
                        key={i}
                        className="result_div border rounded-lg shadow bg-white overflow-hidden"
                    >
                        <img
                            src={hotel.img}
                            alt={hotel.name}
                            className="img"
                        />
                        <div className="p-4">
                            <h2 className="text-lg font-bold">{hotel.name}</h2>
                            <p>{hotel.location}</p>
                            <p className="font-semibold text-blue-600">{hotel.price}</p>
                            <button
                                onClick={() =>
                                    alert(`${hotel.name} mehmonxonasini tanladingiz ✅`)
                                }
                                className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                            >
                                Buyurtma qilish
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Hotels;
