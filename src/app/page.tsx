import Navigation from '@/components/Navigation'
import Button from '@/components/Button'
import Card from '@/components/Card'
import Survey from '@/components/Survey'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-shark mb-6 leading-tight">
              Elevate your business with Liquid's powerful POS systems
            </h1>
            <p className="text-xl sm:text-2xl text-shark/60 mb-8 leading-relaxed max-w-2xl mx-auto">
              Find your ideal Liquid system. Revolutionary POS solutions with low credit card processing rates, customizable AI add-ons, and technology that brings the future to your business today.
            </p>
          </div>
        </div>
        
        {/* Survey Section */}
        <div className="mb-16">
          <Survey />
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-32 px-6 sm:px-8 lg:px-12 bg-athensGray"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl sm:text-6xl font-bold text-shark mb-6">
              Built for Your Business
            </h2>
            <p className="text-xl text-shark/60 max-w-2xl mx-auto">
              Everything you need to run your business efficiently, from point of sale to inventory management
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            <Card
              title="Low Credit Card Rates"
              description="Industry-leading low rates for credit card processing. Keep more of your revenue with transparent pricing and no hidden fees. Save thousands annually."
              icon={
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
            />
            <Card
              title="Customizable AI Add-Ons"
              description="Power your restaurant with AI. Smart inventory management, predictive ordering, dynamic pricing, and personalized customer recommendations. Build the perfect system for your needs."
              icon={
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              }
            />
            <Card
              title="Table Management"
              description="Intuitive table management system. Track reservations, manage waitlists, optimize seating, and turn tables faster. Your host staff will love the simplicity."
              icon={
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              }
            />
            <Card
              title="Kitchen Display System"
              description="Streamline your kitchen operations with our KDS. Real-time order updates, prep timers, and smart routing. Reduce errors and improve ticket times by up to 40%."
              icon={
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
                  />
                </svg>
              }
            />
            <Card
              title="Menu Management"
              description="Easily update menus, prices, and specials in real-time. Create seasonal menus, manage modifiers, and track popular items. Changes sync instantly across all devices."
              icon={
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              }
            />
            <Card
              title="Real-Time Analytics"
              description="Make data-driven decisions with live dashboards. Track sales, popular items, peak hours, staff performance, and profitability. Know your restaurant inside and out."
              icon={
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              }
            />
            <Card
              title="Online Ordering Integration"
              description="Seamlessly integrate with online ordering platforms. Manage dine-in, takeout, and delivery orders from one unified system. Increase revenue streams effortlessly."
              icon={
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              }
            />
            <Card
              title="Staff Management"
              description="Track hours, manage schedules, and monitor performance. Clock in/out functionality, tip distribution, and role-based permissions. Simplify payroll and operations."
              icon={
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              }
            />
            <Card
              title="Inventory & Costing"
              description="Automated inventory tracking with real-time updates. Recipe costing, waste tracking, and low stock alerts. Reduce food costs and minimize waste with intelligent insights."
              icon={
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              }
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 sm:px-8 lg:px-12 bg-white border-t border-shark/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center gap-4">
            <Link href="/" className="text-xl font-bold text-shark hover:text-scienceBlue transition-colors">
              Liquid
            </Link>
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-shark/60">
              <Link href="/privacy-policy" className="hover:text-shark transition-colors">
                Privacy Policy
              </Link>
              <span className="text-shark/40">|</span>
              <Link href="/terms" className="hover:text-shark transition-colors">
                Terms & Conditions
              </Link>
              <span className="text-shark/40">|</span>
              <Link href="/accessibility" className="hover:text-shark transition-colors">
                Accessibility
              </Link>
              <span className="text-shark/40">|</span>
              <Link href="/do-not-sell" className="hover:text-shark transition-colors">
                Do Not Sell/Share My Personal Information
              </Link>
              <span className="text-shark/40">|</span>
              <Link href="/limit-sensitive-info" className="hover:text-shark transition-colors">
                Limit the Use of My Sensitive Personal Information
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

