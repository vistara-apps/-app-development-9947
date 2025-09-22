import React, { useState } from 'react'
import { useNicheCrate } from '../contexts/NicheCrateContext'
import { usePaymentContext } from '../hooks/usePaymentContext'
import { Star, ShoppingCart, Gift } from 'lucide-react'
import BoxCard from './BoxCard'
import PlanSelector from './PlanSelector'
import PaymentModal from './PaymentModal'

export default function BoxDiscovery() {
  const { boxes, plans, selectedNiche, selectedPlan, dispatch } = useNicheCrate()
  const { createSession, isConnected } = usePaymentContext()
  const [showPayment, setShowPayment] = useState(false)
  const [selectedBox, setSelectedBox] = useState(null)
  const [loading, setLoading] = useState(false)

  const niches = [...new Set(boxes.map(box => box.niche))]

  const filteredBoxes = selectedNiche 
    ? boxes.filter(box => box.niche === selectedNiche)
    : boxes

  const handleSelectBox = (box) => {
    setSelectedBox(box)
    dispatch({ type: 'SELECT_NICHE', payload: box.niche })
  }

  const handleSubscribe = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }

    if (!selectedBox || !selectedPlan) {
      alert('Please select a box and plan')
      return
    }

    setLoading(true)
    try {
      const amount = `$${selectedPlan.price / 100}` // Convert to dollars
      await createSession(amount)
      
      // Mock subscription creation
      const subscription = {
        id: Date.now().toString(),
        boxId: selectedBox.id,
        planId: selectedPlan.id,
        status: 'active',
        startDate: new Date(),
        nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
      
      dispatch({ type: 'SET_SUBSCRIPTION', payload: subscription })
      setShowPayment(false)
      alert('Subscription created successfully! 🎉')
    } catch (error) {
      console.error('Payment failed:', error)
      alert('Payment failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-text-primary">
          Discover Curated Delights
        </h2>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Explore subscription boxes tailored to your unique passions and interests
        </p>
      </div>

      {/* Niche Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        <button
          onClick={() => dispatch({ type: 'SELECT_NICHE', payload: null })}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
            !selectedNiche
              ? 'bg-primary text-white'
              : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
          }`}
        >
          All Niches
        </button>
        {niches.map(niche => (
          <button
            key={niche}
            onClick={() => dispatch({ type: 'SELECT_NICHE', payload: niche })}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
              selectedNiche === niche
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
            }`}
          >
            {niche}
          </button>
        ))}
      </div>

      {/* Boxes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredBoxes.map(box => (
          <BoxCard
            key={box.id}
            box={box}
            isSelected={selectedBox?.id === box.id}
            onSelect={() => handleSelectBox(box)}
          />
        ))}
      </div>

      {/* Plan Selection */}
      {selectedBox && (
        <div className="mt-8 animate-fade-in">
          <h3 className="text-xl font-semibold mb-4 text-center">
            Choose Your Plan
          </h3>
          <PlanSelector
            plans={plans}
            selectedPlan={selectedPlan}
            onSelectPlan={(plan) => dispatch({ type: 'SELECT_PLAN', payload: plan })}
          />
          
          {selectedPlan && (
            <div className="mt-6 text-center">
              <button
                onClick={() => setShowPayment(true)}
                disabled={!isConnected}
                className="btn-primary flex items-center space-x-2 mx-auto"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Subscribe for ${selectedPlan.price}/month</span>
              </button>
              {!isConnected && (
                <p className="text-sm text-text-secondary mt-2">
                  Connect your wallet to subscribe
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Payment Modal */}
      {showPayment && (
        <PaymentModal
          box={selectedBox}
          plan={selectedPlan}
          onConfirm={handleSubscribe}
          onCancel={() => setShowPayment(false)}
          loading={loading}
        />
      )}
    </div>
  )
}