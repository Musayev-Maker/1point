// App.js
import React, { useState, useEffect } from 'react';

const ToolCard = ({ tool }) => (
  <div className="border rounded-lg p-4 shadow-md hover:shadow-xl transition-shadow">
    <img src={tool.image} alt={tool.name} className="w-full h-40 object-cover rounded-md" />
    <h3 className="text-xl font-bold mt-2">{tool.name}</h3>
    <p className="text-gray-600">{tool.description}</p>
    <div className="flex justify-between items-center mt-4">
      <span className="text-green-600 font-semibold">{tool.price} so'm / kun</span>
      <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
        Ijara olish
      </button>
    </div>
  </div>
);

export default function RentTools() {
  const [tools, setTools] = useState([
    { id: 1, name: "Perforator Bosch", price: 50000, description: "Beton teshish uchun qulay", image: "https://via.placeholder.com/150" },
    { id: 2, name: "Lazerli o'lchagich", price: 30000, description: "Aniqlik darajasi 1mm", image: "https://via.placeholder.com/150" },
  ]);

  return (
    <div className="container mx-auto p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-blue-800 italic">Rent-Tools</h1>
        <button className="bg-orange-500 text-white px-6 py-2 rounded-full">+ E'lon berish</button>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
      </div>
    </div>
  );
}

// server.js
const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());

// Mock ma'lumotlar (Buni keyinchalik MongoDB ga ulash kerak)
let tools = [
  { id: 1, name: "Perforator Bosch", price: 50000, description: "Beton teshish uchun" },
  { id: 2, name: "Lazerli o'lchagich", price: 30000, description: "Aniqlik darajasi 1mm" }
];

// Barcha asboblarni olish
app.get('/api/tools', (req, res) => {
  res.json(tools);
});

// Yangi asbob qo'shish
app.post('/api/tools', (req, res) => {
  const newTool = { id: tools.length + 1, ...req.body };
  tools.push(newTool);
  res.status(201).json(newTool);
});

app.listen(5000, () => console.log('Server 5000-portda ishlamoqda...'));