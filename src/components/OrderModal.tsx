import React, { useState, useEffect } from 'react'
import { X, ShieldCheck, CheckCircle2, CreditCard, MessageCircle, ExternalLink } from 'lucide-react'
import { SITE_INFO, PRODUCTS } from '../data/salesData'
import type { OrderFormData, CartItem, Product } from '../types/sales'

interface OrderModalProps {
  isOpen: boolean
  onClose: () => void
  initialProduct?: Product
  cartItems?: CartItem[]
}

export const OrderModal: React.FC<OrderModalProps> = ({
  isOpen,
  onClose,
  initialProduct,
  cartItems = [],
}) => {
  // Mode: single package selection vs cart checkout
  const [selectedProductId, setSelectedProductId] = useState<string>(
    initialProduct?.id || 'book-combo'
  )

  const [formData, setFormData] = useState<Omit<OrderFormData, 'packageId' | 'paymentMethod'>>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postcode: '',
    state: 'Selangor',
  })

  const [orderComplete, setOrderComplete] = useState(false)
  const [activePaymentUrl, setActivePaymentUrl] = useState<string>('')

  // Sync initial product when opened
  useEffect(() => {
    if (initialProduct?.id) {
      setSelectedProductId(initialProduct.id)
    } else if (cartItems.length > 0) {
      setSelectedProductId(cartItems[0].product.id)
    }
  }, [initialProduct, cartItems, isOpen])

  if (!isOpen) return null

  // Determine active product & price
  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0]
  const totalPrice = selectedProduct.price
  const paymentLink = selectedProduct.paymentLink || 'https://pay.doku.com/p-link/p/mU8eVT29Se'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    setActivePaymentUrl(paymentLink)

    // Open senangPay / DOKU link in a new tab
    if (paymentLink) {
      window.open(paymentLink, '_blank')
    }

    // Switch to confirmation & WhatsApp dispatch view
    setOrderComplete(true)
  }

  const generateWhatsAppMessage = () => {
    const text = 
`Assalamualaikum Admin / Owner Umrah So Easy,

Saya baru sahaja membuat tempahan & bayaran melalui senangPay di website:

📦 Pakej Dipilih: ${selectedProduct.name}
💰 Jumlah Bayaran: RM ${totalPrice.toFixed(2)}

👤 Butiran Pelanggan & Penghantaran:
• Nama Penuh: ${formData.fullName || '-'}
• No. WhatsApp / Telefon: ${formData.phone || '-'}
• Alamat Emel: ${formData.email || '-'}
• Alamat Penghantaran:
  ${formData.address || '-'}, 
  ${formData.postcode || ''} ${formData.city || ''}, ${formData.state}

Mohon semak bayaran dan proseskan pengeposan buku saya ya. Terima kasih!`

    return encodeURIComponent(text)
  }

  const handleWhatsAppSend = () => {
    const msg = generateWhatsAppMessage()
    window.open(`https://wa.me/${SITE_INFO.whatsappNumber}?text=${msg}`, '_blank')
  }

  const handleReopenPaymentLink = () => {
    if (activePaymentUrl) {
      window.open(activePaymentUrl, '_blank')
    }
  }

  const handleModalClose = () => {
    setOrderComplete(false)
    onClose()
  }

  const MALAYSIAN_STATES = [
    'Selangor',
    'Kuala Lumpur',
    'Johor',
    'Penang',
    'Perak',
    'Kedah',
    'Pahang',
    'Negeri Sembilan',
    'Melaka',
    'Kelantan',
    'Terengganu',
    'Perlis',
    'Sabah',
    'Sarawak',
    'Putrajaya',
    'Labuan',
  ]

  return (
    <div className="modal-overlay" onClick={handleModalClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>Borang Tempahan &amp; Penghantaran</h3>
            <span style={{ fontSize: '0.82rem', color: 'var(--slate-500)' }}>
              Pembayaran Terus Melalui senangPay (DOKU)
            </span>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={handleModalClose}
            aria-label="Tutup modal"
          >
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          {orderComplete ? (
            <div className="success-box">
              <div className="success-icon" style={{ background: '#ecfdf5', color: '#059669' }}>
                <CheckCircle2 size={42} />
              </div>
              
              <h3 className="success-title" style={{ fontSize: '1.4rem', color: '#064e3b', marginBottom: '8px' }}>
                Laman Pembayaran Telah Dibuka!
              </h3>
              
              <p className="success-desc" style={{ marginBottom: '18px' }}>
                Terima kasih <strong>{formData.fullName}</strong>. Tab gerbang pembayaran rasmi <strong>senangPay (DOKU)</strong> telah dibuka untuk anda melengkapkan bayaran <strong>RM {totalPrice.toFixed(2)}</strong>.
              </p>

              {/* Order Summary Confirmation */}
              <div
                style={{
                  background: 'var(--sand-50)',
                  border: '1.5px solid var(--sand-300)',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px',
                  marginBottom: '20px',
                  textAlign: 'left',
                }}
              >
                <div style={{ fontWeight: 800, color: 'var(--primary-900)', marginBottom: '8px', fontSize: '0.95rem' }}>
                  Ringkasan Tempahan Anda:
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--slate-700)', marginBottom: '4px' }}>
                  • <strong>Pakej:</strong> {selectedProduct.name}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--slate-700)', marginBottom: '4px' }}>
                  • <strong>Jumlah:</strong> RM {totalPrice.toFixed(2)}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--slate-700)', marginBottom: '4px' }}>
                  • <strong>Penerima:</strong> {formData.fullName} ({formData.phone})
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--slate-700)' }}>
                  • <strong>Alamat:</strong> {formData.address}, {formData.postcode} {formData.city}, {formData.state}
                </div>
              </div>

              {/* Crucial Next Step: Notify Owner via WhatsApp */}
              <div
                style={{
                  background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
                  border: '2px solid #059669',
                  borderRadius: 'var(--radius-lg)',
                  padding: '18px 20px',
                  marginBottom: '22px',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#065f46', fontWeight: 800, fontSize: '1rem', marginBottom: '6px' }}>
                  <MessageCircle size={22} color="#059669" />
                  <span>LANGKAH PENTING: Notis WhatsApp ke Owner</span>
                </div>
                <p style={{ fontSize: '0.88rem', color: '#064e3b', margin: '0 0 14px 0', lineHeight: 1.5 }}>
                  Klik butang hijau di bawah untuk menghantar maklumat tempahan dan alamat penghantaran anda terus ke WhatsApp rasmi owner supaya pesanan anda dapat disahkan dan dipos dengan segera!
                </p>

                <button
                  type="button"
                  className="btn-cta pulse-anim"
                  style={{
                    width: '100%',
                    background: '#25D366',
                    borderColor: '#1ea952',
                    color: '#ffffff',
                    fontSize: '1.05rem',
                    padding: '14px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                  }}
                  onClick={handleWhatsAppSend}
                >
                  <MessageCircle size={22} />
                  <span>HANTAR BUTIRAN KE WHATSAPP OWNER SEKARANG</span>
                </button>
              </div>

              {/* Secondary Helper Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ width: '100%', fontSize: '0.88rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                  onClick={handleReopenPaymentLink}
                >
                  <ExternalLink size={16} />
                  <span>Tab Bayaran Tidak Terbuka? Klik Sini Untuk Buka Semula senangPay</span>
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  style={{ width: '100%', fontSize: '0.88rem' }}
                  onClick={handleModalClose}
                >
                  Selesai &amp; Kembali ke Laman Utama
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* 1. Package Selector */}
              <div className="package-selector">
                <label className="package-selector-label">
                  1. Pilih Pakej Pilihan Anda:
                </label>
                <div className="package-option-cards">
                  {PRODUCTS.map((prod) => {
                    const isSelected = selectedProductId === prod.id
                    const isCombo = prod.id === 'book-combo'

                    return (
                      <div
                        key={prod.id}
                        className={`package-option-card ${isSelected ? 'selected' : ''}`}
                        onClick={() => setSelectedProductId(prod.id)}
                      >
                        <div className="package-option-left">
                          <input
                            type="radio"
                            name="packageSelection"
                            checked={isSelected}
                            onChange={() => setSelectedProductId(prod.id)}
                            style={{ accentColor: 'var(--primary-700)', width: '18px', height: '18px' }}
                          />
                          <div>
                            <div className="package-option-name" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span>{prod.name}</span>
                              {isCombo && (
                                <span
                                  style={{
                                    background: 'var(--gold-500)',
                                    color: '#1e293b',
                                    fontSize: '0.72rem',
                                    fontWeight: 800,
                                    padding: '2px 8px',
                                    borderRadius: '999px',
                                  }}
                                >
                                  ⭐ JIMAT 49%
                                </span>
                              )}
                            </div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--slate-500)', marginTop: '2px' }}>
                              {isCombo
                                ? 'Dapat KEDUA-DUA Buku 1 & Buku 2 (Paling Lengkap & Disyorkan)'
                                : prod.id === 'book-1'
                                ? 'Buku 1: Panduan Persediaan Awal, Dokumen, Flight & Hotel'
                                : 'Buku 2: Panduan Lengkap Rukun Ibadah Umrah & Ziarah'}
                            </div>
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div className="package-option-price">
                            RM {prod.price.toFixed(2)}
                          </div>
                          {prod.originalPrice && (
                            <div style={{ fontSize: '0.78rem', color: 'var(--slate-400)', textDecoration: 'line-through' }}>
                              RM {prod.originalPrice.toFixed(2)}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* 2. Customer Delivery Information Form */}
              <div style={{ marginBottom: '20px' }}>
                <label className="package-selector-label">
                  2. Maklumat Penerima &amp; Penghantaran Pos:
                </label>
                <div className="form-grid">
                  <div className="form-group full">
                    <label className="form-label">Nama Penuh Penerima *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Ahmad bin Ismail"
                      className="form-input"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Nombor WhatsApp / Telefon *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Contoh: 0123456789"
                      className="form-input"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                    <span style={{ fontSize: '0.74rem', color: 'var(--slate-500)' }}>
                      Untuk notis penghantaran pos &amp; tracking
                    </span>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Alamat Emel Rasmi *</label>
                    <input
                      type="email"
                      required
                      placeholder="Contoh: ahmad@gmail.com"
                      className="form-input"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                    <span style={{ fontSize: '0.74rem', color: 'var(--slate-500)' }}>
                      Untuk resit pembayaran &amp; link e-book
                    </span>
                  </div>

                  <div className="form-group full">
                    <label className="form-label">Alamat Lengkap Penghantaran Pos *</label>
                    <input
                      type="text"
                      required
                      placeholder="No. Rumah, Nama Jalan, Blok / Bangunan, Taman"
                      className="form-input"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Bandar *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Shah Alam"
                      className="form-input"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Poskod *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: 40000"
                      className="form-input"
                      value={formData.postcode}
                      onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
                    />
                  </div>

                  <div className="form-group full">
                    <label className="form-label">Negeri *</label>
                    <select
                      className="form-select"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    >
                      {MALAYSIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Order Summary Callout */}
              <div className="order-summary-box">
                <div>
                  <div className="order-total-label">Jumlah Pembayaran:</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--slate-600)' }}>
                    Pakej: <strong>{selectedProduct.name}</strong>
                  </div>
                </div>
                <div className="order-total-price">
                  RM {totalPrice.toFixed(2)}
                </div>
              </div>

              {/* Primary Action Button */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button
                  type="submit"
                  className="btn-cta pulse-anim"
                  style={{ width: '100%', padding: '16px', fontSize: '1.05rem' }}
                >
                  <CreditCard size={20} />
                  <span>TERUSKAN KE PEMBAYARAN SENANGPAY (RM {totalPrice.toFixed(2)})</span>
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  style={{ width: '100%', fontSize: '0.9rem' }}
                  onClick={handleWhatsAppSend}
                >
                  <MessageCircle size={18} color="#16a34a" />
                  <span>Atau Terus WhatsApp Owner (Bantuan &amp; Soalan)</span>
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  marginTop: '16px',
                  fontSize: '0.78rem',
                  color: 'var(--slate-500)',
                }}
              >
                <ShieldCheck size={16} color="var(--primary-700)" />
                <span>Pembayaran diproses secara selamat melalui gerbang rasmi senangPay (DOKU).</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
