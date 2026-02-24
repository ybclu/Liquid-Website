'use client'

import { useState } from 'react'

interface Inquiry {
  id: number
  company_name: string
  contact_name: string
  email: string
  phone_number: string
  address: string
  created_at: string
}

export default function AdminPage() {
  const [password, setPassword] = useState('')
  const [authenticated, setAuthenticated] = useState(false)
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [total, setTotal] = useState(0)
  const [todayCount, setTodayCount] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/inquiries', {
        headers: { 'x-admin-password': password },
      })

      if (res.status === 401) {
        setError('Incorrect password.')
        setLoading(false)
        return
      }

      if (!res.ok) {
        setError('Failed to load inquiries.')
        setLoading(false)
        return
      }

      const data = await res.json()
      setInquiries(data.inquiries)
      setTotal(data.total)
      setTodayCount(data.todayCount)
      setAuthenticated(true)
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/inquiries', {
        headers: { 'x-admin-password': password },
      })
      const data = await res.json()
      setInquiries(data.inquiries)
      setTotal(data.total)
      setTodayCount(data.todayCount)
    } catch {
      setError('Failed to refresh.')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dt: string) => {
    return new Date(dt).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const filtered = inquiries.filter((inq) => {
    const q = search.toLowerCase()
    return (
      inq.company_name.toLowerCase().includes(q) ||
      inq.contact_name.toLowerCase().includes(q) ||
      inq.email.toLowerCase().includes(q) ||
      inq.phone_number.includes(q)
    )
  })

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-shark mb-2">Admin</h1>
            <p className="text-shark/50 text-sm">POS Inquiry Dashboard</p>
          </div>

          <form
            onSubmit={handleLogin}
            className="bg-white border border-shark/10 rounded-3xl p-8 shadow-sm space-y-5"
          >
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-700 text-sm">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="password"
                className="block text-shark font-semibold mb-2 text-sm"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoFocus
                className="w-full px-4 py-3 rounded-xl border border-shark/20 bg-white focus:outline-none focus:ring-2 focus:ring-scienceBlue focus:border-transparent text-shark"
                placeholder="Enter admin password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-scienceBlue text-white font-semibold hover:bg-scienceBlue/90 transition-colors disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-athensGray">
      {/* Header */}
      <header className="bg-white border-b border-shark/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-shark">POS Inquiry Dashboard</h1>
            <p className="text-shark/50 text-sm mt-0.5">Liquid Admin</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              disabled={loading}
              className="px-4 py-2 text-sm rounded-xl border border-shark/20 text-shark hover:bg-shark/5 transition-colors disabled:opacity-50"
            >
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
            <button
              onClick={() => {
                setAuthenticated(false)
                setPassword('')
                setInquiries([])
              }}
              className="px-4 py-2 text-sm rounded-xl bg-shark/5 text-shark hover:bg-shark/10 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-shark/10 p-6">
            <p className="text-shark/50 text-sm font-medium uppercase tracking-wide">Total Inquiries</p>
            <p className="text-4xl font-bold text-shark mt-1">{total}</p>
          </div>
          <div className="bg-white rounded-2xl border border-shark/10 p-6">
            <p className="text-shark/50 text-sm font-medium uppercase tracking-wide">Received Today</p>
            <p className="text-4xl font-bold text-scienceBlue mt-1">{todayCount}</p>
          </div>
        </div>

        {/* Search + Table */}
        <div className="bg-white rounded-2xl border border-shark/10 overflow-hidden">
          <div className="px-6 py-4 border-b border-shark/10 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
            <h2 className="text-lg font-semibold text-shark">
              All Inquiries
              {search && (
                <span className="ml-2 text-sm font-normal text-shark/50">
                  {filtered.length} result{filtered.length !== 1 ? 's' : ''}
                </span>
              )}
            </h2>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, company, email..."
              className="px-4 py-2 text-sm rounded-xl border border-shark/20 bg-athensGray focus:outline-none focus:ring-2 focus:ring-scienceBlue focus:border-transparent text-shark w-full sm:w-64"
            />
          </div>

          {filtered.length === 0 ? (
            <div className="px-6 py-16 text-center text-shark/40">
              {inquiries.length === 0
                ? 'No inquiries yet.'
                : 'No results match your search.'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-athensGray text-shark/60 uppercase text-xs tracking-wide">
                    <th className="px-5 py-3 text-left font-semibold">#</th>
                    <th className="px-5 py-3 text-left font-semibold">Company</th>
                    <th className="px-5 py-3 text-left font-semibold">Contact</th>
                    <th className="px-5 py-3 text-left font-semibold">Email</th>
                    <th className="px-5 py-3 text-left font-semibold">Phone</th>
                    <th className="px-5 py-3 text-left font-semibold">Address</th>
                    <th className="px-5 py-3 text-left font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-shark/5">
                  {filtered.map((inq) => (
                    <tr key={inq.id} className="hover:bg-athensGray/60 transition-colors">
                      <td className="px-5 py-4 text-shark/40 font-mono">{inq.id}</td>
                      <td className="px-5 py-4 text-shark font-semibold whitespace-nowrap">
                        {inq.company_name}
                      </td>
                      <td className="px-5 py-4 text-shark whitespace-nowrap">{inq.contact_name}</td>
                      <td className="px-5 py-4">
                        <a
                          href={`mailto:${inq.email}`}
                          className="text-scienceBlue hover:underline"
                        >
                          {inq.email}
                        </a>
                      </td>
                      <td className="px-5 py-4 text-shark whitespace-nowrap">{inq.phone_number}</td>
                      <td className="px-5 py-4 text-shark/70 max-w-[200px] truncate" title={inq.address}>
                        {inq.address}
                      </td>
                      <td className="px-5 py-4 text-shark/50 whitespace-nowrap">
                        {formatDate(inq.created_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
