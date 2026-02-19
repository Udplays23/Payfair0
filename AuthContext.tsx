import { Zap, BarChart3, Shield, Smartphone, DollarSign, Phone } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
            PayFair
          </div>
          <button
            onClick={onGetStarted}
            className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
          >
            Get Started
          </button>
        </nav>
      </header>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-6xl font-bold text-gray-900 mb-6">
              Fair Wages.
              <br />
              <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                On Time. Every Time.
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Empowering Nepali laborers with transparent payments, fair wages, and instant transfers. No more delays. No more disputes.
            </p>
            <div className="flex gap-4">
              <button
                onClick={onGetStarted}
                className="px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                Get Started Free
              </button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl transform -rotate-2 hover:rotate-0 transition-transform">
            <h3 className="text-2xl font-bold text-blue-900 mb-4 flex items-center gap-2">
              🇳🇵 Built for Nepali Workers
            </h3>
            <p className="text-gray-600 mb-6">
              Join thousands of laborers who receive their wages fairly and on time through PayFair.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { number: '15K+', label: 'Active Workers' },
                { number: '100%', label: 'On-Time Payments' },
                { number: '5M+', label: 'NPR Processed' },
                { number: '4.9★', label: 'User Rating' },
              ].map((stat) => (
                <div key={stat.label} className="bg-gray-50 p-4 rounded-xl border-l-4 border-orange-500">
                  <div className="text-3xl font-bold text-orange-500">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-orange-100 text-orange-600 px-6 py-2 rounded-full font-semibold text-sm mb-4">
              OUR FEATURES
            </span>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Everything You Need for Fair Pay
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              PayFair provides comprehensive tools to ensure laborers receive fair wages without delays or disputes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Instant Wage Transfers',
                description: 'Get paid immediately after work completion. No waiting periods. Direct bank transfer or mobile wallet deposit within minutes.',
              },
              {
                icon: BarChart3,
                title: 'Transparent Wage Tracking',
                description: 'Track your daily wages, hours worked, and payment history. Complete transparency in every transaction with digital receipts.',
              },
              {
                icon: Shield,
                title: 'Payment Protection',
                description: 'Smart escrow system holds employer payments until work is verified. Your wages are guaranteed and protected.',
              },
              {
                icon: Smartphone,
                title: 'Easy Mobile Access',
                description: 'Simple app interface in Nepali. Clock in/out, track hours, and receive payments all from your smartphone.',
              },
              {
                icon: DollarSign,
                title: 'Fair Rate Calculator',
                description: 'See standard wage rates for your trade in your area. Know your worth and negotiate fair compensation.',
              },
              {
                icon: Phone,
                title: 'Dispute Resolution',
                description: 'Quick support team to resolve any payment disputes. We mediate fairly between workers and employers.',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-gray-50 p-8 rounded-2xl hover:shadow-lg hover:-translate-y-2 transition-all border-2 border-transparent hover:border-orange-500"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block bg-yellow-400 text-blue-900 px-6 py-2 rounded-full font-semibold text-sm mb-4">
              SIMPLE PROCESS
            </span>
            <h2 className="text-5xl font-bold mb-4">How PayFair Works</h2>
            <p className="text-xl text-blue-200">Four simple steps to fair and timely wages</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                number: '1',
                title: 'Register',
                description: 'Sign up as a laborer with your mobile number and basic details. Free and takes less than 2 minutes.',
              },
              {
                number: '2',
                title: 'Find Work',
                description: 'Browse jobs in your area or get matched with employers seeking your skills and trade.',
              },
              {
                number: '3',
                title: 'Track Hours',
                description: 'Clock in when you start work and clock out when done. App automatically calculates your wages.',
              },
              {
                number: '4',
                title: 'Get Paid',
                description: 'Receive instant payment after work verification. Money goes directly to your account or wallet.',
              },
            ].map((step) => (
              <div key={step.number} className="text-center">
                <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center text-4xl font-bold text-blue-900 mx-auto mb-6 shadow-lg">
                  {step.number}
                </div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-blue-200">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">Ready to Get Paid Fairly?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of Nepali laborers who trust PayFair for transparent, timely, and fair wage payments.
          </p>
          <button
            onClick={onGetStarted}
            className="px-10 py-4 bg-white text-orange-600 rounded-full font-bold text-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all"
          >
            Get Started Now
          </button>
        </div>
      </section>
    </div>
  );
}
