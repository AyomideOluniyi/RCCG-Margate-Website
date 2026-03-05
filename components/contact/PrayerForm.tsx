'use client'
import { useForm } from 'react-hook-form'
import { useState } from 'react'

type PrayerData = {
  name: string
  email?: string
  request: string
  isPrivate: boolean
}

export function PrayerForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const { register, handleSubmit, reset, formState: { errors } } = useForm<PrayerData>()

  const onSubmit = async (data: PrayerData) => {
    setStatus('loading')
    try {
      const res = await fetch('/api/prayer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setStatus('success')
        reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputClass = 'w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#1B1764]/30 focus:border-[#1B1764] transition-all'
  const labelClass = 'block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5'

  if (status === 'success') {
    return (
      <div className="rounded-2xl bg-amber-50 border border-amber-200 p-8 text-center">
        <div className="text-4xl mb-3">🙏</div>
        <h3 className="text-lg font-bold text-amber-900 mb-2">Prayer Request Received</h3>
        <p className="text-amber-800 text-sm">Our prayer team will be praying for you. You are not alone.</p>
        <button onClick={() => setStatus('idle')} className="mt-4 text-sm text-amber-700 underline">Submit another</button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 bg-[#fafafa] rounded-2xl p-6 border border-gray-100">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Your Name *</label>
          <input
            {...register('name', { required: 'Name is required' })}
            placeholder="First name is fine"
            className={inputClass}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Email (optional)</label>
          <input {...register('email')} placeholder="For a follow-up if needed" type="email" className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass}>Prayer Request *</label>
        <textarea
          {...register('request', { required: 'Please share your prayer request', minLength: { value: 10, message: 'Please provide more detail' } })}
          rows={4}
          placeholder="Share what you'd like us to pray for..."
          className={inputClass}
        />
        {errors.request && <p className="text-red-500 text-xs mt-1">{errors.request.message}</p>}
      </div>

      <label className="flex items-center gap-3 cursor-pointer">
        <input {...register('isPrivate')} type="checkbox" className="w-4 h-4 accent-[#1B1764]" />
        <span className="text-sm text-gray-600">Keep this request private (only shared with our pastoral team)</span>
      </label>

      {status === 'error' && (
        <div className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          Something went wrong. Please try again.
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-[#1B1764] hover:bg-[#241D8A] text-white font-bold py-3.5 rounded-xl transition-colors disabled:opacity-50"
      >
        {status === 'loading' ? 'Submitting...' : '🙏 Submit Prayer Request'}
      </button>
    </form>
  )
}
