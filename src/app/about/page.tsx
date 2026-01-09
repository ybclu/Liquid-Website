import Navigation from '@/components/Navigation'
import Card from '@/components/Card'
import Survey from '@/components/Survey'

export default function About() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-8 px-6 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-shark mb-6 leading-tight">
              About Liquid
            </h1>
            <p className="text-xl sm:text-2xl text-shark/60 mb-8 leading-relaxed max-w-2xl mx-auto">
              Revolutionizing the POS industry with cutting-edge technology and unparalleled customer support
            </p>
          </div>
        </div>
        
        {/* Survey Section */}
        <div className="mb-4">
          <Survey />
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-6 sm:px-8 lg:px-12 bg-athensGray">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold text-shark mb-6 text-center">
              Our Mission
            </h2>
            <p className="text-xl text-shark/70 leading-relaxed mb-8 text-center">
              At Liquid, we believe that running a business shouldn't be complicated. Our mission is to provide powerful, intuitive POS solutions that help restaurants and retail businesses thrive. We're committed to innovation, transparency, and putting our customers first.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Liquid Section */}
      <section className="py-16 px-6 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl sm:text-6xl font-bold text-shark mb-6">
              Why Choose Liquid?
            </h2>
            <p className="text-xl text-shark/60 max-w-2xl mx-auto">
              We're building the future of point-of-sale systems, one feature at a time
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            <Card
              title="Industry-Leading Technology"
              description="Our POS system is built on the latest technology stack, ensuring fast performance, reliability, and scalability for businesses of all sizes."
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
              title="Low Credit Card Rates"
              description="We offer some of the lowest credit card processing rates in the industry, helping you keep more of your hard-earned revenue."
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
              description="Power your business with AI-driven features. From inventory management to predictive analytics, customize your system to fit your needs."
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
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              }
            />
            <Card
              title="24/7 Customer Support"
              description="Our dedicated support team is available around the clock to help you succeed. Get answers when you need them, day or night."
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
                    d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              }
            />
            <Card
              title="Seamless Integrations"
              description="Connect Liquid with your favorite tools. We integrate with accounting software, delivery platforms, marketing tools, and more."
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
                    d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 011-1h1a2 2 0 100-4H7a1 1 0 01-1-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
                  />
                </svg>
              }
            />
            <Card
              title="Transparent Pricing"
              description="No hidden fees, no surprises. We believe in honest, transparent pricing that helps you make informed decisions for your business."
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
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              }
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-6 sm:px-8 lg:px-12 bg-athensGray">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-shark mb-12">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="glass rounded-2xl p-8 border border-shark/10">
                <h3 className="text-2xl font-bold text-shark mb-4">Innovation</h3>
                <p className="text-shark/70 leading-relaxed">
                  We're constantly pushing the boundaries of what's possible in POS technology, bringing you the latest features and capabilities.
                </p>
              </div>
              <div className="glass rounded-2xl p-8 border border-shark/10">
                <h3 className="text-2xl font-bold text-shark mb-4">Customer First</h3>
                <p className="text-shark/70 leading-relaxed">
                  Your success is our success. We listen to your feedback and build features that actually solve real business problems.
                </p>
              </div>
              <div className="glass rounded-2xl p-8 border border-shark/10">
                <h3 className="text-2xl font-bold text-shark mb-4">Reliability</h3>
                <p className="text-shark/70 leading-relaxed">
                  When your business depends on it, you need a system you can trust. We build for reliability and uptime.
                </p>
              </div>
              <div className="glass rounded-2xl p-8 border border-shark/10">
                <h3 className="text-2xl font-bold text-shark mb-4">Transparency</h3>
                <p className="text-shark/70 leading-relaxed">
                  No hidden fees, no fine print. We believe in honest communication and straightforward pricing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

