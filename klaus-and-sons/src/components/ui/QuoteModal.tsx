"use client"

import { createContext, useContext, useState, ReactNode } from "react"
import { X } from "lucide-react"
import { QuoteForm } from "@/components/home/QuoteForm"

const QuoteModalContext = createContext<{ openModal: () => void }>({ openModal: () => {} })

export function useQuoteModal() {
  return useContext(QuoteModalContext)
}

export function QuoteModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <QuoteModalContext.Provider value={{ openModal: () => setIsOpen(true) }}>
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => { if (e.target === e.currentTarget) setIsOpen(false) }}
        >
          <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            <button
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/80 flex items-center justify-center hover:bg-white shadow-md transition-all"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
            <QuoteForm />
          </div>
        </div>
      )}
    </QuoteModalContext.Provider>
  )
}
