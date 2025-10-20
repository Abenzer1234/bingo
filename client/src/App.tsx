import React from 'react'
import BingoMultiplayer from './BingoMultiplayer'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg p-6">
        <BingoMultiplayer />
      </div>
    </div>
  )
}
