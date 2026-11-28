import React, { useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { paymentAPI, reservationAPI } from '../services/api'
import { CreditCard, AlertCircle, CheckCircle, Shield } from 'lucide-react'

export default function PaymentPage() {
  const { reservationId } = useParams()
  const [searchParams] = useSearchParams()
  const amount = parseFloat(searchParams.get('amount') || '0')
  const navigate = useNavigate()

  const [form, setForm] = useState({ method: 'CREDIT_CARD', cardNumber: '', cardHolder: '', expiryDate: '', cvv: '' })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await paymentAPI.process({
        reservationId: parseInt(reservationId),
        amount,
        method: form.method,
        cardNumber: form.cardNumber,
        cardHolder: form.cardHolder,
        expiryDate: form.expiryDate,
        cvv: form.cvv
      })

      if (data.status === 'SUCCESS') {
        await reservationAPI.confirm(reservationId)
        setResult({ success: true, transactionRef: data.transactionRef, message: data.message })
      } else {
        setResult({ success: false, message: data.message || 'Payment failed. Please try again.' })
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Payment processing failed')
    } finally {
      setLoading(false)
    }
  }

  if (result) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${result.success ? 'bg-green-50' : 'bg-red-50'}`}>
          {result.success ? <CheckCircle className="h-10 w-10 text-green-500" /> : <AlertCircle className="h-10 w-10 text-red-500" />}
        </div>
        <h2 className={`text-2xl font-bold mb-2 ${result.success ? 'text-green-700' : 'text-red-700'}`}>
          {result.success ? '🎉 Booking Confirmed!' : '❌ Payment Failed'}
        </h2>
        <p className="text-gray-600 mb-2">{result.message}</p>
        {result.transactionRef && <p className="text-xs text-gray-400 mb-6">Ref: {result.transactionRef}</p>}
        {result.success
          ? <button onClick={() => navigate('/my-reservations')} className="btn-primary px-8 py-3">View My Bookings</button>
          : <button onClick={() => setResult(null)} className="btn-primary px-8 py-3">Try Again</button>}
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Complete Payment</h1>
      <div className="flex items-center space-x-2 text-green-600 text-sm mb-6">
        <Shield className="h-4 w-4" />
        <span>Simulated secure payment – for academic demonstration only</span>
      </div>

      <div className="bg-primary-50 rounded-xl p-4 mb-6">
        <p className="text-primary-700 text-sm">Amount to pay</p>
        <p className="text-3xl font-bold text-primary-900">₹{amount.toLocaleString()}</p>
        <p className="text-xs text-primary-500 mt-1">Reservation #{reservationId}</p>
      </div>

      {error && (
        <div className="flex items-center space-x-2 bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 mb-4">
          <AlertCircle className="h-4 w-4" /><p className="text-sm">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
          <select className="input-field" value={form.method}
            onChange={(e) => setForm({ ...form, method: e.target.value })}>
            <option value="CREDIT_CARD">Credit Card</option>
            <option value="DEBIT_CARD">Debit Card</option>
            <option value="UPI">UPI</option>
            <option value="NET_BANKING">Net Banking</option>
          </select>
        </div>

        {(form.method === 'CREDIT_CARD' || form.method === 'DEBIT_CARD') && <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input type="text" className="input-field pl-10" placeholder="4111 1111 1111 1111"
                maxLength={19} value={form.cardNumber}
                onChange={(e) => setForm({ ...form, cardNumber: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Card Holder Name</label>
            <input type="text" className="input-field" placeholder="JOHN DOE" value={form.cardHolder}
              onChange={(e) => setForm({ ...form, cardHolder: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Expiry (MM/YY)</label>
              <input type="text" className="input-field" placeholder="12/27" maxLength={5} value={form.expiryDate}
                onChange={(e) => setForm({ ...form, expiryDate: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
              <input type="password" className="input-field" placeholder="•••" maxLength={4} value={form.cvv}
                onChange={(e) => setForm({ ...form, cvv: e.target.value })} />
            </div>
          </div>
        </>}

        {form.method === 'UPI' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">UPI ID</label>
            <input type="text" className="input-field" placeholder="yourname@upi" />
          </div>
        )}

        <button type="submit" disabled={loading}
          className="w-full btn-primary py-3 text-base disabled:opacity-50">
          {loading ? 'Processing payment…' : `Pay ₹${amount.toLocaleString()}`}
        </button>

        <p className="text-xs text-center text-gray-400">
          ⚠️ This is a simulated payment system. No real transactions are processed.
        </p>
      </form>
    </div>
  )
}
