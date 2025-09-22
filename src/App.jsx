import React, { useState } from 'react'
import { NicheCrateProvider } from './contexts/NicheCrateContext'
import Header from './components/Header'
import BoxDiscovery from './components/BoxDiscovery'
import SubscriptionManagement from './components/SubscriptionManagement'
import SocialSharing from './components/SocialSharing'

function App() {
  const [currentView, setCurrentView] = useState('discovery')

  return (
    <NicheCrateProvider>
      <div className="min-h-screen bg-bg">
        <Header currentView={currentView} setCurrentView={setCurrentView} />
        
        <main className="container mx-auto px-4 py-8">
          <div className="frame-container animate-fade-in">
            {currentView === 'discovery' && <BoxDiscovery />}
            {currentView === 'subscription' && <SubscriptionManagement />}
            {currentView === 'social' && <SocialSharing />}
          </div>
        </main>
      </div>
    </NicheCrateProvider>
  )
}

export default App