import React from 'react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Package, Users, Settings } from 'lucide-react'

export default function Header({ currentView, setCurrentView }) {
  const navItems = [
    { id: 'discovery', label: 'Discover', icon: Package },
    { id: 'social', label: 'Community', icon: Users },
    { id: 'subscription', label: 'Manage', icon: Settings }
  ]

  return (
    <header className="bg-surface shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <Package className="w-8 h-8 text-accent" />
              <h1 className="text-xl font-bold text-text-primary">NicheCrate</h1>
            </div>
            
            <nav className="hidden md:flex space-x-6">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setCurrentView(id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors duration-200 ${
                    currentView === id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{label}</span>
                </button>
              ))}
            </nav>
          </div>
          
          <ConnectButton />
        </div>
        
        {/* Mobile Navigation */}
        <nav className="md:hidden mt-4 flex space-x-2">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setCurrentView(id)}
              className={`flex-1 flex items-center justify-center space-x-1 px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                currentView === id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}