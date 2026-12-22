"use client"

import { useState, useSyncExternalStore } from "react"
import { createPortal } from "react-dom"
import { useUserName } from "@/hooks/useUserName"
import { getGreeting } from "@/lib/greeting"

const emptySubscribe = () => () => {}

export default function OnboardingGreeting() {
  const { name, setName, clearName, isLoaded } = useUserName()
  const [inputValue, setInputValue] = useState("")
  const [isEditing, setIsEditing] = useState(false)
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)

  const showModal = isEditing || (isLoaded && !name)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return
    setName(inputValue)
    setIsEditing(false)
    setInputValue("")
  }

  const handleEditClick = () => {
    setInputValue(name ?? "")
    setIsEditing(true)
  }

  if (!isLoaded) return null

  const modal = showModal ? (
    <div className="onboarding-overlay" role="dialog" aria-modal="true">
      <div className="onboarding-modal">
        <h2 className="onboarding-title">
          {isEditing ? "Edit your name" : "Welcome to CUBOSAPIENS"}
        </h2>
        <p className="onboarding-subtitle">
          {isEditing
            ? "Update the name we use to greet you."
            : "What should we call you?"}
        </p>
        <form onSubmit={handleSubmit} className="onboarding-form">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Your name or nickname"
            className="onboarding-input"
            autoFocus
            maxLength={30}
          />
          <div className="onboarding-actions">
            <button type="submit" className="onboarding-submit">
              {isEditing ? "Save" : "Continue"}
            </button>
            {isEditing && (
              <button
                type="button"
                className="onboarding-cancel"
                onClick={() => {
                  setIsEditing(false)
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
        {isEditing && (
          <button
            type="button"
            className="onboarding-reset"
            onClick={() => {
              clearName()
              setIsEditing(false)
            }}
          >
            Forget my name
          </button>
        )}
      </div>
    </div>
  ) : null

  return (
    <>
      {name && (
        <p className="hero-greeting">
          {getGreeting()}, {name}
          <button
            type="button"
            onClick={handleEditClick}
            className="hero-greeting-edit"
            aria-label="Edit your name"
          >
            <i className="fas fa-pen" />
          </button>
        </p>
      )}

      {mounted && modal && createPortal(modal, document.body)}
    </>
  )
}
