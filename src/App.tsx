import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter as Router } from 'react-router-dom'
import Header from './components/sections/Header'
import Hero from './components/sections/Hero'
import BodySignals from './components/sections/BodySignals'
import ApproachComparison from './components/sections/ApproachComparison'
import QuoteSection from './components/sections/QuoteSection'
import SuccessFactors from './components/sections/SuccessFactors'
import MainQuote from './components/sections/MainQuote'
import Testimonials from './components/sections/Testimonials'
import VideoSection from './components/sections/VideoSection'
import FAQ from './components/sections/FAQ'
import Footer from './components/sections/Footer'

// Create a client for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-white">
          <Header />
          <main>
            <Hero />
            <BodySignals />
            <ApproachComparison />
            <QuoteSection />
            <SuccessFactors />
            <MainQuote />
            <Testimonials />
            <VideoSection />
            <FAQ />
          </main>
          <Footer />
        </div>
      </Router>
    </QueryClientProvider>
  )
}

export default App
