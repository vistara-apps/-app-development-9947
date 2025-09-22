import React, { createContext, useContext, useReducer } from 'react'
import { mockData } from '../data/mockData'

const NicheCrateContext = createContext()

const initialState = {
  user: null,
  subscription: null,
  selectedNiche: null,
  selectedPlan: null,
  boxes: mockData.boxes,
  plans: mockData.plans,
  products: mockData.products,
  unboxings: mockData.unboxings
}

function nicheCrateReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_SUBSCRIPTION':
      return { ...state, subscription: action.payload }
    case 'SELECT_NICHE':
      return { ...state, selectedNiche: action.payload }
    case 'SELECT_PLAN':
      return { ...state, selectedPlan: action.payload }
    case 'UPDATE_SUBSCRIPTION_STATUS':
      return {
        ...state,
        subscription: state.subscription ? {
          ...state.subscription,
          status: action.payload
        } : null
      }
    case 'ADD_UNBOXING':
      return {
        ...state,
        unboxings: [action.payload, ...state.unboxings]
      }
    default:
      return state
  }
}

export function NicheCrateProvider({ children }) {
  const [state, dispatch] = useReducer(nicheCrateReducer, initialState)

  const value = {
    ...state,
    dispatch
  }

  return (
    <NicheCrateContext.Provider value={value}>
      {children}
    </NicheCrateContext.Provider>
  )
}

export function useNicheCrate() {
  const context = useContext(NicheCrateContext)
  if (!context) {
    throw new Error('useNicheCrate must be used within a NicheCrateProvider')
  }
  return context
}