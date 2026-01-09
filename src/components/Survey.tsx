'use client'

import { useState } from 'react'
import Button from './Button'

interface SurveyData {
  hasPOS: string | null
  industry: string | null
  monthlyVolume: string | null
}

export default function Survey() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState<SurveyData>({
    hasPOS: null,
    industry: null,
    monthlyVolume: null,
  })

  const handleAnswer = (field: keyof SurveyData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }))
    setTimeout(() => {
      if (step < 3) {
        setStep(step + 1)
      } else {
        // Handle completion - could redirect or show results
        handleComplete()
      }
    }, 300)
  }

  const handleComplete = () => {
    // Here you could submit the data or redirect to get-started
    window.location.href = '/get-started'
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="glass rounded-xl p-4 md:p-5 border border-shark/10 relative group overflow-hidden">
        {/* Top decorative line with hover effect */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-shark transition-all duration-300 group-hover:h-1.5 group-hover:bg-gradient-to-r group-hover:from-scienceBlue group-hover:via-shark group-hover:to-scienceBlue group-hover:shadow-lg group-hover:shadow-scienceBlue/50"></div>
        
        {/* Survey Title */}
        <div className="mb-2 text-center pt-0">
          <h2 className="text-[13px] font-medium text-shark leading-tight">
            Stop Fighting Your Software. Help Us Build the System That Works for You.
          </h2>
        </div>

        {/* Progress Indicator */}
        <div className="mb-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-shark/60">
              Step {step} of 3
            </span>
            <button
              onClick={handleBack}
              className={`text-xs font-medium text-scienceBlue transition-colors ${
                step === 1 ? 'invisible' : 'hover:text-scienceBlue/80'
              }`}
            >
              Step back
            </button>
          </div>
          <div className="w-full bg-shark/10 rounded-full h-0.5">
            <div
              className="bg-scienceBlue h-0.5 rounded-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Do you currently have a POS system? */}
        {step === 1 && (
          <div className="space-y-2">
            <h2 className="text-base md:text-lg font-bold text-shark mb-2">
              Do you currently have a POS system?
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleAnswer('hasPOS', 'yes')}
                className={`glass rounded-lg p-2 border border-shark/20 transition-all duration-200 text-left ${
                  data.hasPOS === 'yes'
                    ? 'border-scienceBlue bg-scienceBlue/5'
                    : 'hover:border-shark/40'
                }`}
              >
                <div className="text-sm font-bold text-shark mb-0.5">Yes</div>
                <div className="text-shark/60 text-xs">
                  I'm using a POS system
                </div>
              </button>
              <button
                onClick={() => handleAnswer('hasPOS', 'no')}
                className={`glass rounded-lg p-2 border border-shark/20 transition-all duration-200 text-left ${
                  data.hasPOS === 'no'
                    ? 'border-scienceBlue bg-scienceBlue/5'
                    : 'hover:border-shark/40'
                }`}
              >
                <div className="text-sm font-bold text-shark mb-0.5">No</div>
                <div className="text-shark/60 text-xs">
                  I don't have a POS system
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Which industry? */}
        {step === 2 && (
          <div className="space-y-2">
            <h2 className="text-base md:text-lg font-bold text-shark mb-2">
              What is your industry?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <button
                onClick={() => handleAnswer('industry', 'restaurant')}
                className={`glass rounded-lg p-2 border border-shark/20 transition-all duration-200 text-left ${
                  data.industry === 'restaurant'
                    ? 'border-scienceBlue bg-scienceBlue/5'
                    : 'hover:border-shark/40'
                }`}
              >
                <div className="text-sm font-bold text-shark mb-0.5">
                  Restaurant
                </div>
                <div className="text-shark/60 text-xs">
                  Full service, quick service, and more
                </div>
              </button>
              <button
                onClick={() => handleAnswer('industry', 'retail')}
                className={`glass rounded-lg p-2 border border-shark/20 transition-all duration-200 text-left ${
                  data.industry === 'retail'
                    ? 'border-scienceBlue bg-scienceBlue/5'
                    : 'hover:border-shark/40'
                }`}
              >
                <div className="text-sm font-bold text-shark mb-0.5">Retail</div>
                <div className="text-shark/60 text-xs">
                  Boutiques, stores, and shops
                </div>
              </button>
              <button
                onClick={() => handleAnswer('industry', 'service')}
                className={`glass rounded-lg p-2 border border-shark/20 transition-all duration-200 text-left ${
                  data.industry === 'service'
                    ? 'border-scienceBlue bg-scienceBlue/5'
                    : 'hover:border-shark/40'
                }`}
              >
                <div className="text-sm font-bold text-shark mb-0.5">Service</div>
                <div className="text-shark/60 text-xs">
                  Personal and professional services
                </div>
              </button>
              <button
                onClick={() => handleAnswer('industry', 'other')}
                className={`glass rounded-lg p-2 border border-shark/20 transition-all duration-200 text-left md:col-span-3 ${
                  data.industry === 'other'
                    ? 'border-scienceBlue bg-scienceBlue/5'
                    : 'hover:border-shark/40'
                }`}
              >
                <div className="text-sm font-bold text-shark mb-0.5">Other</div>
                <div className="text-shark/60 text-xs">
                  Other business types
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Monthly processing volume */}
        {step === 3 && (
          <div className="space-y-2">
            <h2 className="text-base md:text-lg font-bold text-shark mb-2">
              What is your monthly processing volume?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <button
                onClick={() => handleAnswer('monthlyVolume', '0-5000')}
                className={`glass rounded-lg p-2 border border-shark/20 transition-all duration-200 text-left ${
                  data.monthlyVolume === '0-5000'
                    ? 'border-scienceBlue bg-scienceBlue/5'
                    : 'hover:border-shark/40'
                }`}
              >
                <div className="text-sm font-bold text-shark mb-0.5">
                  $0 - $5,000
                </div>
                <div className="text-shark/60 text-xs">Just getting started</div>
              </button>
              <button
                onClick={() => handleAnswer('monthlyVolume', '5000-10000')}
                className={`glass rounded-lg p-2 border border-shark/20 transition-all duration-200 text-left ${
                  data.monthlyVolume === '5000-10000'
                    ? 'border-scienceBlue bg-scienceBlue/5'
                    : 'hover:border-shark/40'
                }`}
              >
                <div className="text-sm font-bold text-shark mb-0.5">
                  $5,000 - $10,000
                </div>
                <div className="text-shark/60 text-xs">Growing business</div>
              </button>
              <button
                onClick={() => handleAnswer('monthlyVolume', '10000-50000')}
                className={`glass rounded-lg p-2 border border-shark/20 transition-all duration-200 text-left ${
                  data.monthlyVolume === '10000-50000'
                    ? 'border-scienceBlue bg-scienceBlue/5'
                    : 'hover:border-shark/40'
                }`}
              >
                <div className="text-sm font-bold text-shark mb-0.5">
                  $10,000 - $50,000
                </div>
                <div className="text-shark/60 text-xs">Established business</div>
              </button>
              <button
                onClick={() => handleAnswer('monthlyVolume', '50000-100000')}
                className={`glass rounded-lg p-2 border border-shark/20 transition-all duration-200 text-left ${
                  data.monthlyVolume === '50000-100000'
                    ? 'border-scienceBlue bg-scienceBlue/5'
                    : 'hover:border-shark/40'
                }`}
              >
                <div className="text-sm font-bold text-shark mb-0.5">
                  $50,000 - $100,000
                </div>
                <div className="text-shark/60 text-xs">High volume</div>
              </button>
              <button
                onClick={() => handleAnswer('monthlyVolume', '100000+')}
                className={`glass rounded-lg p-2 border border-shark/20 transition-all duration-200 text-left md:col-span-2 ${
                  data.monthlyVolume === '100000+'
                    ? 'border-scienceBlue bg-scienceBlue/5'
                    : 'hover:border-shark/40'
                }`}
              >
                <div className="text-sm font-bold text-shark mb-0.5">$100,000+</div>
                <div className="text-shark/60 text-xs">Enterprise level</div>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

