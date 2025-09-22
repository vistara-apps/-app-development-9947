import React, { useState } from 'react'
import { useNicheCrate } from '../contexts/NicheCrateContext'
import { X, Camera } from 'lucide-react'

export default function ShareUnboxingModal({ onShare, onClose }) {
  const { boxes } = useNicheCrate()
  const [caption, setCaption] = useState('')
  const [selectedBox, setSelectedBox] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!selectedBox || !caption.trim()) {
      alert('Please select a box and add a caption')
      return
    }
    onShare(caption, selectedBox)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-md w-full mx-auto animate-slide-up max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 sticky top-0 bg-surface">
          <h3 className="text-xl font-semibold">Share Your Unboxing</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Box Selection */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">
              Which box are you unboxing?
            </label>
            <div className="grid grid-cols-2 gap-3">
              {boxes.map(box => (
                <button
                  key={box.id}
                  type="button"
                  onClick={() => setSelectedBox(box)}
                  className={`p-3 rounded-lg border-2 text-left transition-all duration-200 ${
                    selectedBox?.id === box.id
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">{box.image}</span>
                    <div>
                      <p className="font-medium text-sm">{box.title}</p>
                      <p className="text-xs text-text-secondary">{box.niche}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Caption */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Share your thoughts
            </label>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="What did you discover in your box? Share your excitement!"
              className="w-full p-3 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
              rows={4}
            />
          </div>

          {/* Preview */}
          {selectedBox && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm font-medium text-text-primary mb-2">Preview:</p>
              <div className="flex items-center space-x-3">
                <span className="text-3xl">{selectedBox.image}</span>
                <div>
                  <p className="font-medium">{selectedBox.title}</p>
                  <p className="text-sm text-text-secondary line-clamp-2">
                    {caption || 'Your caption will appear here...'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary flex items-center justify-center space-x-2"
            >
              <Camera className="w-5 h-5" />
              <span>Share</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}