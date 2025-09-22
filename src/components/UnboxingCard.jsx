import React from 'react'
import { Heart, MessageCircle, Share } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

export default function UnboxingCard({ unboxing, isLiked, onLike }) {
  return (
    <div className="bg-surface rounded-lg shadow-card overflow-hidden">
      {/* Header */}
      <div className="p-4 flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-r from-accent to-primary rounded-full flex items-center justify-center text-white font-semibold">
          {unboxing.user[1].toUpperCase()}
        </div>
        <div>
          <p className="font-semibold text-text-primary">{unboxing.user}</p>
          <p className="text-sm text-text-secondary">
            {formatDistanceToNow(unboxing.timestamp, { addSuffix: true })}
          </p>
        </div>
      </div>

      {/* Unboxing Image */}
      <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
        <span className="text-8xl">{unboxing.image}</span>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <p className="font-medium text-text-primary">{unboxing.boxTitle}</p>
          <p className="text-text-secondary mt-1">{unboxing.caption}</p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center space-x-4">
            <button
              onClick={onLike}
              className={`flex items-center space-x-2 transition-colors duration-200 ${
                isLiked ? 'text-red-500' : 'text-text-secondary hover:text-red-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
              <span className="text-sm font-medium">
                {unboxing.likes + (isLiked ? 1 : 0)}
              </span>
            </button>
            
            <button className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors duration-200">
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm">Comment</span>
            </button>
          </div>
          
          <button className="text-text-secondary hover:text-text-primary transition-colors duration-200">
            <Share className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}