import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { PainPoints } from './components/PainPoints'
import { Solution } from './components/Solution'
import { LearningModules } from './components/LearningModules'
import { Comparison } from './components/Comparison'
import { TargetAudience } from './components/TargetAudience'
import { ConfidenceSection } from './components/ConfidenceSection'
import { BookPreview } from './components/BookPreview'
import { ValueProposition } from './components/ValueProposition'
import { ProductList } from './components/ProductList'
import { Bonuses } from './components/Bonuses'
import { Disclaimer } from './components/Disclaimer'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { StickyBottomBar } from './components/StickyBottomBar'
import './styles/sales.css'

export default function App() {
  const handleOpenOrder = () => {
    const el = document.getElementById('produk') || document.getElementById('harga')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="umrah-sales-page">
      {/* Navigation Header */}
      <Navbar onOpenOrder={handleOpenOrder} />

      <main>
        {/* 1. Hero Section */}
        <Hero onOpenOrder={handleOpenOrder} />

        {/* 2. Masalah Customer */}
        <PainPoints />

        {/* 3. Solution */}
        <Solution />

        {/* 4. Apa Yang Anda Akan Belajar? */}
        <LearningModules />

        {/* 5. Apa Yang Membezakan UMRAH SO EASY? */}
        <Comparison />

        {/* 6. Untuk Siapa? */}
        <TargetAudience />

        {/* 7. Tak Perlu Jadi Travel Expert */}
        <ConfidenceSection />

        {/* 8. Preview Buku */}
        <BookPreview />

        {/* 9. Value Proposition */}
        <ValueProposition />

        {/* 10. Senarai Produk Pilihan (3 Column Direct Links to senangPay) */}
        <ProductList />

        {/* 11. Cadangan Bonus */}
        <Bonuses />

        {/* 12. Disclaimer */}
        <Disclaimer />

        {/* 13. Final CTA */}
        <FinalCTA onOpenOrder={handleOpenOrder} />
      </main>

      {/* Footer Rasmi Perniagaan */}
      <Footer />

      {/* Floating Sticky Bottom Bar */}
      <StickyBottomBar onOpenOrder={handleOpenOrder} />
    </div>
  )
}
