import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { name, email, request, isPrivate } = await req.json()

    if (!name || !request) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const { Resend } = await import('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)

    await resend.emails.send({
      from: 'website@rccgopenheavenccmargate.org.uk',
      to: process.env.CONTACT_EMAIL || 'info@rccgopenheavenccmargate.org.uk',
      subject: `[Prayer Request]${isPrivate ? ' 🔒 Private' : ''} - from ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #006B35;">🙏 Prayer Request</h2>
          ${isPrivate ? '<p style="background:#fff3cd;padding:8px;border-radius:4px;"><strong>⚠️ Private request - pastoral team only</strong></p>' : ''}
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px; color: #666; width: 120px;">Name</td><td style="padding: 8px; font-weight: bold;">${name}</td></tr>
            ${email ? `<tr><td style="padding: 8px; color: #666;">Email</td><td style="padding: 8px;">${email}</td></tr>` : ''}
            <tr><td style="padding: 8px; color: #666;">Private?</td><td style="padding: 8px;">${isPrivate ? 'Yes' : 'No'}</td></tr>
          </table>
          <div style="margin-top: 16px; padding: 16px; background: #f9f9f9; border-radius: 8px;">
            <strong>Prayer Request:</strong><br/>${request.replace(/\n/g, '<br/>')}
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Prayer request error:', error)
    return NextResponse.json({ error: 'Failed to submit prayer request' }, { status: 500 })
  }
}
