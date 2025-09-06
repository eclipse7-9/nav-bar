import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './nav.jsx'
export default function App() {
 return (
    <div>
      <Navbar />
      <h1 className=" text-4xl font-bold text-center mt-10 text-black -950">
        Ejemplo de navbar
      </h1>
      <h3 className=" text-2xl font-bold text-center mt-10 text-gray-600">lorem ipsum</h3>
    </div>
 )
} 