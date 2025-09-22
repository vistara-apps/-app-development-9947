import React from 'react'
import { Check } from 'lucide-react'

export default function PlanSelector({ plans, selectedPlan, onSelectPlan }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
      {plans.map(plan => (
        <div
          key={plan.id}
          onClick={() => onSelectPlan(plan)}
          className={`cursor-pointer p-6 rounded-lg border-2 transition-all duration-200 ${
            selectedPlan?.id === plan.id
              ? 'border-primary bg-primary/5'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-text-primary">
                {plan.name}
              </h3>
              {selectedPlan?.id === plan.id && (
                <Check className="w-6 h-6 text-primary" />
              )}
            </div>
            
            <div className="text-3xl font-bold text-text-primary">
              ${plan.price}
              <span className="text-base font-normal text-text-secondary">
                /month
              </span>
            </div>
            
            <p className="text-text-secondary">
              {plan.description}
            </p>
            
            <ul className="space-y-2">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-center space-x-2 text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  )
}