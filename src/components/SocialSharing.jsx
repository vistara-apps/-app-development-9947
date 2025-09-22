import React, { useState } from 'react'
import { useNicheCrate } from '../contexts/NicheCrateContext'
import { Heart, MessageCircle, Share, Camera, Plus } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import UnboxingCard from './UnboxingCard'
import ShareUnboxingModal from './ShareUnboxingModal'

export default function SocialSharing() {
  const { unboxings, dispatch } = useNicheCrate()
  const [showShareModal, setShowShareModal] = useState(false)
  const [likedPosts, setLikedPosts] = useState(new Set())

  const handleLike = (unboxingId) => {
    setLikedPosts(prev => {
      const newLiked = new Set(prev)
      if (newLiked.has(unboxingId)) {
        newLiked.delete(unboxingId)
      } else {
        newLiked.add(unboxingId)
      }
      return newLiked
    })
  }

  const handleShare = (caption, selectedBox) => {
    const newUnboxing = {
      id: Date.now().toString(),
      user: '@you',
      boxTitle: selectedBox.title,
      image: selectedBox.image,
      caption,
      likes: 0,
      timestamp: new Date()
    }
    
    dispatch({ type: 'ADD_UNBOXING', payload: newUnboxing })
    setShowShareModal(false)
    alert('Unboxing shared successfully! 🎉')
  }

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-text-primary">
          Community Unboxings
        </h2>
        <p className="text-text-secondary">
          Discover what fellow enthusiasts are finding in their boxes
        </p>
        
        <button
          onClick={() => setShowShareModal(true)}
          className="btn-primary flex items-center space-x-2 mx-auto"
        >
          <Camera className="w-5 h-5" />
          <span>Share Your Unboxing</span>
        </button>
      </div>

      {/* Unboxings Feed */}
      <div className="space-y-6 max-w-2xl mx-auto">
        {unboxings.map(unboxing => (
          <UnboxingCard
            key={unboxing.id}
            unboxing={unboxing}
            isLiked={likedPosts.has(unboxing.id)}
            onLike={() => handleLike(unboxing.id)}
          />
        ))}
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <ShareUnboxingModal
          onShare={handleShare}
          onClose={() => setShowShareModal(false)}
        />
      )}
    </div>
  )
}