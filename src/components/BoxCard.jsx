import React from 'react'
import { Star } from 'lucide-react'

export default function BoxCard({ box, isSelected, onSelect }) {
  return (
    <div
      onClick={onSelect}
      className={`cursor-pointer transition-all duration-200 transform hover:scale-105 ${
        isSelected ? 'ring-2 ring-primary' : ''
      }`}
    >
      <div className="bg-surface rounded-lg shadow-card overflow-hidden">
        <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
          <span className="text-6xl">{box.image}</span>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-semibold text-text-primary">
                {box.title}
              </h3>
              <p className="text-sm text-accent font-medium">
                {box.niche}
              </p>
            </div>
            <div className="flex items-center space-x-1 text-sm">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{box.rating}</span>
            </div>
          </div>
          
          <p className="text-text-secondary">
            {box.description}
          </p>
          
          <div className="space-y-2">
            <h4 className="font-medium text-text-primary">What's Inside:</h4>
            <ul className="text-sm text-text-secondary space-y-1">
              {box.items.map((item, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className="text-2xl font-bold text-text-primary">
              ${box.price}
            </span>
            <span className="text-sm text-text-secondary">
              per month
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}