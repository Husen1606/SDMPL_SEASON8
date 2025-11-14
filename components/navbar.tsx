"use client"

export default function Navbar() {
  return (
    <nav className="bg-black text-white border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="font-bold text-black text-lg">🏏</span>
            </div>
            <div>
              <span className="text-lg font-bold hidden sm:inline text-white">SDMPL</span>
              <span className="text-xs text-gray-400 block">Cricket Tournament</span>
            </div>
          </div>
          <div className="text-sm text-gray-400">2025</div>
        </div>
      </div>
    </nav>
  )
}
