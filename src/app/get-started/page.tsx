'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import Navigation from '@/components/Navigation'
import Button from '@/components/Button'

export default function GetStarted() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phoneNumber: '',
    address: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError(null)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit form')
      }

      setSuccess(true)
      // Reset form
      setFormData({
        companyName: '',
        contactName: '',
        email: '',
        phoneNumber: '',
        address: '',
      })

      // Redirect to home after 2 seconds
      setTimeout(() => {
        router.push('/')
      }, 2000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      <section className="pt-32 pb-24 px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl sm:text-6xl font-bold text-shark mb-4">
              Get Started with Liquid
            </h1>
            <p className="text-xl text-shark/60">
              Tell us about your business and we'll get in touch
            </p>
          </div>

          {success ? (
            <div className="glass rounded-3xl p-12 text-center border border-shark/10">
              <div className="mb-6">
                <svg
                  className="w-16 h-16 mx-auto text-scienceBlue"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-shark mb-4">
                Thank You!
              </h2>
              <p className="text-lg text-shark/70 mb-6">
                We've received your information and will contact you shortly.
              </p>
              <p className="text-sm text-shark/50">
                Redirecting you to the homepage...
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="glass rounded-3xl p-10 border border-shark/10 space-y-6"
            >
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
                  {error}
                </div>
              )}

              <div>
                <label
                  htmlFor="companyName"
                  className="block text-shark font-semibold mb-2 text-lg"
                >
                  Company Name *
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-shark/20 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-scienceBlue focus:border-transparent text-shark text-lg"
                  placeholder="Enter your company name"
                />
              </div>

              <div>
                <label
                  htmlFor="contactName"
                  className="block text-shark font-semibold mb-2 text-lg"
                >
                  Contact Name *
                </label>
                <input
                  type="text"
                  id="contactName"
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-shark/20 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-scienceBlue focus:border-transparent text-shark text-lg"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-shark font-semibold mb-2 text-lg"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-shark/20 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-scienceBlue focus:border-transparent text-shark text-lg"
                  placeholder="your.email@company.com"
                />
              </div>

              <div>
                <label
                  htmlFor="phoneNumber"
                  className="block text-shark font-semibold mb-2 text-lg"
                >
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-shark/20 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-scienceBlue focus:border-transparent text-shark text-lg"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label
                  htmlFor="address"
                  className="block text-shark font-semibold mb-2 text-lg"
                >
                  Address *
                </label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-shark/20 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-scienceBlue focus:border-transparent text-shark text-lg resize-none"
                  placeholder="Enter your business address"
                />
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting}
                  className="flex-1"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => router.push('/')}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}

