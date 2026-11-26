import React, { useState } from 'react'
import { Zap, ZoomIn, Check, ShieldCheck, Star, MessageCircle, ExternalLink } from 'lucide-react'
import { PRODUCTS, SITE_INFO } from '../data/salesData'
import type { Product } from '../types/sales'
import { ImageModal } from './ImageModal'

interface ProductListProps {
  onDirectBuy?: (product: Product) => void
}

const PRODUCT_HIGHLIGHTS: Record<string, string[]> = {
  'book-combo': [
    'Dapat KEDUA-DUA Buku 1 & Buku 2 sekali gus',
    'Buku 1: Persediaan dokumen, visa, flight, hotel & bajet',
    'Buku 2: Panduan lengkap ibadah Umrah, Miqat, Tawaf & Sa\'i',
    'Termasuk infografik visual, peta & QR code video guide',
    'Penjimatan RM 38.20 (Harga asal RM 78.00)',
  ],
  'book-1': [
    'Persediaan awal sebelum berangkat ke Tanah Suci',
    'Langkah permohonan visa pelancong & urusan permit',
    'Tips memilih penerbangan & booking hotel bajet',
    'Panduan pengangkutan (Haramain, bas & teksi)',
    'Senarai semak (packing list) pakaian & barangan penting',
  ],
  'book-2': [
    'Panduan lengkap langkah demi langkah ibadah Umrah',
    'Penerangan rukun: Miqat, Ihram, Tawaf, Sa\'i & Tahallul',
    'Doa-doa pilihan dan adab ziarah di Makkah & Madinah',
    'Panduan tempahan slot Raudhah melalui aplikasi rasmi',
    'Rujukan ringkas & padat mudah dibawa ke Tanah Suci',
  ],
}

export const ProductList: React.FC<ProductListProps> = ({ onDirectBuy }) => {
  const [previewImage, setPreviewImage] = useState<{
    url: string
    alt: string
  } | null>(null)

  const handleBuy = (prod: Product) => {
    if (onDirectBuy) {
      onDirectBuy(prod)
    }
    if (prod.paymentLink) {
      window.open(prod.paymentLink, '_blank')
    }
  }

  return (
    <section id="produk" className="section-pad product-section">
      <div id="harga" style={{ position: 'absolute', top: '-80px', visibility: 'hidden' }} />
      <div className="container">
        <div className="section-header">
          <div className="badge-tag gold">
            <Star size={14} />
            <span>Pilihan Buku &amp; Pakej Rasmi</span>
          </div>
          <h2 className="section-title">Pilih Panduan Umrah DIY Anda</h2>
          <p className="section-subtitle">
            Dapatkan <strong>Pakej Kombo Lengkap (2 Buku)</strong> untuk penjimatan maksimum, 
            atau beli <strong>Buku 1 / Buku 2 secara berasingan</strong> mengikut keperluan anda.
          </p>
        </div>

        {/* 3-Column Product Cards Grid */}
        <div className="product-cards-grid">
          {PRODUCTS.map((prod) => {
            const isCombo = prod.id === 'book-combo'
            const highlights = PRODUCT_HIGHLIGHTS[prod.id] || []

            return (
              <div 
                key={prod.id} 
                className={`product-card ${isCombo ? 'featured-combo-card' : ''}`}
              >
                {/* Badge flag */}
                {prod.badge && (
                  <div className={`product-badge-flag ${isCombo ? 'combo-flag' : ''}`}>
                    {prod.badge}
                  </div>
                )}

                {/* Poster Image Section */}
                {isCombo ? (
                  /* Dual Book Image Preview for Combo */
                  <div
                    className="product-image-container combo-dual-images"
                    onClick={() => setPreviewImage({ url: '/images/book-mockup.jpg', alt: 'Pakej Kombo Dua-dua Buku 1 & 2' })}
                    title="Klik untuk lihat gambar saiz penuh"
                  >
                    <div className="dual-book-wrapper">
                      <div className="dual-book-item">
                        <span className="dual-book-tag">Buku 1</span>
                        <img 
                          src="/images/book-1.jpeg" 
                          alt="Buku 1 - Panduan Awal & Persediaan" 
                          className="dual-poster-img"
                          loading="lazy"
                        />
                      </div>
                      <div className="dual-plus-badge">+</div>
                      <div className="dual-book-item">
                        <span className="dual-book-tag">Buku 2</span>
                        <img 
                          src="/images/book-2.jpeg" 
                          alt="Buku 2 - Umrah So Easy Lengkap" 
                          className="dual-poster-img"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div className="image-hover-overlay">
                      <ZoomIn size={26} />
                      <span>Klik Untuk Saiz Penuh</span>
                    </div>
                  </div>
                ) : (
                  /* Single Book Image */
                  <div
                    className="product-image-container single-book-image"
                    onClick={() => setPreviewImage({ url: prod.image, alt: prod.name })}
                    title="Klik untuk lihat gambar saiz penuh"
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="product-poster-img"
                      loading="lazy"
                    />
                    <div className="image-hover-overlay">
                      <ZoomIn size={26} />
                      <span>Klik Untuk Saiz Penuh</span>
                    </div>
                  </div>
                )}

                {/* Product Info & Direct Action */}
                <div className="product-card-body">
                  <div className="product-card-header">
                    <div>
                      {isCombo && (
                        <span className="combo-subtag">PILIHAN TERBAIK &amp; LENGKAP</span>
                      )}
                      <h3 className="product-card-title">{prod.name}</h3>
                    </div>
                    <div className="product-price-wrapper">
                      {prod.originalPrice && (
                        <span className="product-original-price">
                          RM {prod.originalPrice.toFixed(2)}
                        </span>
                      )}
                      <span className="product-current-price">
                        RM {prod.price.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Highlights checklist */}
                  {highlights.length > 0 && (
                    <ul className="product-highlights-list">
                      {highlights.map((point, idx) => (
                        <li key={idx}>
                          <Check size={16} className="highlight-check-icon" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Direct Buy Action Button (Direct to senangPay link) */}
                  <div className="product-actions-group">
                    <button
                      type="button"
                      className="btn-buy-now full-width"
                      onClick={() => handleBuy(prod)}
                    >
                      <Zap size={18} />
                      <span>
                        {isCombo
                          ? 'BAYAR TERUS KOMBO (RM 39.80)'
                          : `BAYAR TERUS — RM ${prod.price.toFixed(2)}`}
                      </span>
                      <ExternalLink size={16} style={{ marginLeft: '4px', opacity: 0.8 }} />
                    </button>
                  </div>

                  <div className="product-card-trust">
                    <ShieldCheck size={14} />
                    <span>Terus ke Gerbang Rasmi senangPay (DOKU)</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Global section note */}
        <div className="product-section-footer">
          <p>
            🔒 Pembayaran diproses dengan selamat melalui gerbang rasmi <strong>senangPay (DOKU)</strong> yang menyokong FPX Online Banking, DuitNow QR, dan Kad Debit/Kredit. Butiran tempahan dan resit akan direkodkan serta-merta.
          </p>

          <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'center' }}>
            <a
              href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent('Assalamualaikum Admin, saya ingin bertanya mengenai buku Umrah So Easy.')}`}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: '#25D366',
                color: '#ffffff',
                padding: '10px 22px',
                borderRadius: '999px',
                fontWeight: 700,
                fontSize: '0.88rem',
                textDecoration: 'none',
                boxShadow: '0 4px 12px rgba(37, 211, 102, 0.3)',
                transition: 'transform 0.2s ease',
              }}
            >
              <MessageCircle size={18} />
              <span>Ada Soalan Sebelum Membeli? WhatsApp Kami</span>
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox for zooming in */}
      <ImageModal
        isOpen={Boolean(previewImage)}
        imageUrl={previewImage?.url || null}
        imageAlt={previewImage?.alt || ''}
        onClose={() => setPreviewImage(null)}
      />
    </section>
  )
}
