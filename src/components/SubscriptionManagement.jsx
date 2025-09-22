import React, { useState } from 'react'
import { useNicheCrate } from '../contexts/NicheCrateContext'
import { Calendar, Package, CreditCard, Settings, Pause, Play, X } from 'lucide-react'
import SubscriptionStatusBadge from './SubscriptionStatusBadge'

export default function SubscriptionManagement() {
  const { subscription, boxes, plans, dispatch } = useNicheCrate()
  const [showActions, setShowActions] = useState(false)

  if (!subscription) {
    return (
      <div className="text-center space-y-6 py-12">
        <Package className="w-16 h-16 text-gray-300 mx-auto" />
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">
            No Active Subscription
          </h2>
          <p className="text-text-secondary">
            Discover amazing boxes and start your subscription journey
          </p>
        </div>
      </div>
    )
  }

  const currentBox = boxes.find(box => box.id === subscription.boxId)
  const currentPlan = plans.find(plan => plan.id === subscription.planId)

  const handleStatusChange = (newStatus) => {
    dispatch({ type: 'UPDATE_SUBSCRIPTION_STATUS', payload: newStatus })
    setShowActions(false)
    
    const statusMessages = {
      'paused': 'Subscription paused successfully',
      'active': 'Subscription resumed successfully', 
      'cancelled': 'Subscription cancelled successfully'
    }
    
    alert(statusMessages[newStatus])
  }

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-text-primary">
          Manage Subscription
        </h2>
        <p className="text-text-secondary">
          Control your subscription preferences and billing
        </p>
      </div>

      {/* Current Subscription Card */}
      <div className="bg-surface rounded-lg shadow-card p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">Current Subscription</h3>
          <SubscriptionStatusBadge status={subscription.status} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <span className="text-4xl">{currentBox?.image}</span>
              <div>
                <h4 className="font-semibold text-lg">{currentBox?.title}</h4>
                <p className="text-text-secondary">{currentBox?.niche}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <h5 className="font-medium">What's Included:</h5>
              <ul className="text-sm text-text-secondary space-y-1">
                {currentBox?.items.map((item, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <CreditCard className="w-5 h-5 text-text-secondary" />
                <div>
                  <p className="font-medium">{currentPlan?.name} Plan</p>
                  <p className="text-sm text-text-secondary">
                    ${currentPlan?.price}/month
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-text-secondary" />
                <div>
                  <p className="font-medium">Next Billing</p>
                  <p className="text-sm text-text-secondary">
                    {subscription.nextBillingDate?.toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="border-t border-gray-100 pt-6">
          {!showActions ? (
            <button
              onClick={() => setShowActions(true)}
              className="btn-outline flex items-center space-x-2 mx-auto"
            >
              <Settings className="w-5 h-5" />
              <span>Manage Subscription</span>
            </button>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3 justify-center">
                {subscription.status === 'active' && (
                  <button
                    onClick={() => handleStatusChange('paused')}
                    className="flex items-center space-x-2 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-md hover:bg-yellow-200 transition-colors duration-200"
                  >
                    <Pause className="w-4 h-4" />
                    <span>Pause Subscription</span>
                  </button>
                )}
                
                {subscription.status === 'paused' && (
                  <button
                    onClick={() => handleStatusChange('active')}
                    className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-800 rounded-md hover:bg-green-200 transition-colors duration-200"
                  >
                    <Play className="w-4 h-4" />
                    <span>Resume Subscription</span>
                  </button>
                )}
                
                <button
                  onClick={() => handleStatusChange('cancelled')}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-100 text-red-800 rounded-md hover:bg-red-200 transition-colors duration-200"
                >
                  <X className="w-4 h-4" />
                  <span>Cancel Subscription</span>
                </button>
              </div>
              
              <div className="text-center">
                <button
                  onClick={() => setShowActions(false)}
                  className="text-sm text-text-secondary hover:text-text-primary"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Billing History */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="text-xl font-semibold mb-4">Billing History</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
            <div>
              <p className="font-medium">January 2024</p>
              <p className="text-sm text-text-secondary">
                {currentBox?.title} - {currentPlan?.name}
              </p>
            </div>
            <div className="text-right">
              <p className="font-medium">${currentPlan?.price}</p>
              <p className="text-sm text-green-600">Paid</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
            <div>
              <p className="font-medium">December 2023</p>
              <p className="text-sm text-text-secondary">
                {currentBox?.title} - {currentPlan?.name}
              </p>
            </div>
            <div className="text-right">
              <p className="font-medium">${currentPlan?.price}</p>
              <p className="text-sm text-green-600">Paid</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}