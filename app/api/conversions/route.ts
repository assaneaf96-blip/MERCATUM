import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'

function hashSha256(val: string): string {
  if (!val) return ''
  return crypto.createHash('sha256').update(val.trim().toLowerCase()).digest('hex')
}

function hashPhone(val: string): string {
  if (!val) return ''
  // Normalisation du numéro (ex: +34 691 34 98 40 -> 34691349840)
  const cleaned = val.replace(/[^0-9]/g, '')
  return crypto.createHash('sha256').update(cleaned).digest('hex')
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      eventName,
      eventId,
      eventSourceUrl,
      userData = {},
      customData = {},
      testEventCode,
    } = body

    if (!eventName) {
      return NextResponse.json({ error: 'eventName is required' }, { status: 400 })
    }

    const pixelId = process.env.META_PIXEL_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID || '1629592038644959'
    const accessToken =
      process.env.META_ACCESS_TOKEN ||
      process.env.FB_ACCESS_TOKEN ||
      process.env.FACEBOOK_CONVERSIONS_API_TOKEN ||
      'EAAWrTZAfYc9ABSllksdlXKCtcz98WZAU9ytoTpUy4VYBjJvWDaSOzP2OFp2WtXj2FwNELnVKEwSDSAyGERVSZAZC6oZAzYQo3657GF1ZAM4a2zsi3vvnDUFsM6K2Gt3UObDkMR6kBAt1NabknH1ckQYV1R2XD0WrYI5zqns5KL6RXl0mAqy3HgBQA6Nk0vCAZDZD'

    // Récupération de l'IP et de l'User-Agent client pour un Event Match Quality élevé
    const forwarded = req.headers.get('x-forwarded-for')
    const clientIpAddress = forwarded ? forwarded.split(',')[0].trim() : req.headers.get('x-real-ip') || undefined
    const clientUserAgent = req.headers.get('user-agent') || undefined

    const fbp = (userData?.fbp || req.cookies.get('_fbp')?.value || '').trim()
    let fbc = (userData?.fbc || req.cookies.get('_fbc')?.value || '').trim()

    // Si fbc est fourni sous forme d'un fbclid brut, le formater selon la norme officielle Meta: fb.1.<timestamp_ms>.<fbclid>
    if (fbc && !fbc.startsWith('fb.')) {
      fbc = `fb.1.${Date.now()}.${fbc}`
    }

    const hashedUserData: Record<string, any> = {
      client_ip_address: clientIpAddress,
      client_user_agent: clientUserAgent,
      country: [hashSha256('es')],
    }

    if (fbp) hashedUserData.fbp = fbp
    if (fbc) hashedUserData.fbc = fbc

    if (userData.email) {
      hashedUserData.em = [hashSha256(userData.email)]
    }
    if (userData.phone) {
      hashedUserData.ph = [hashPhone(userData.phone)]
    }
    if (userData.fullName) {
      const parts = userData.fullName.trim().split(/\s+/)
      if (parts[0]) hashedUserData.fn = [hashSha256(parts[0])]
      if (parts.length > 1) hashedUserData.ln = [hashSha256(parts.slice(1).join(' '))]
    }
    if (userData.address) {
      hashedUserData.zp = [hashSha256(userData.address.match(/\b\d{5}\b/)?.[0] || '')].filter(Boolean)
    }

    const eventPayload: Record<string, any> = {
      event_name: eventName,
      event_time: Math.floor(Date.now() / 1000),
      event_id: eventId || `ev_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
      event_source_url: eventSourceUrl || 'https://www.beckenhogar.com',
      action_source: 'website',
      user_data: hashedUserData,
      custom_data: {
        currency: customData.currency || 'EUR',
        value: Number(customData.value || 0),
        ...(customData.content_name ? { content_name: customData.content_name } : {}),
        ...(customData.content_ids ? { content_ids: customData.content_ids } : {}),
        ...(customData.content_type ? { content_type: customData.content_type } : {}),
        ...(customData.num_items ? { num_items: Number(customData.num_items) } : {}),
        ...(customData.order_id ? { order_id: String(customData.order_id) } : {}),
      },
    }

    const metaRequestBody: Record<string, any> = {
      data: [eventPayload],
    }

    const activeTestCode = testEventCode || process.env.META_TEST_EVENT_CODE
    if (activeTestCode) {
      metaRequestBody.test_event_code = activeTestCode
    }

    let metaResult: any = null
    let capiSent = false

    if (accessToken && pixelId) {
      try {
        const metaRes = await fetch(
          `https://graph.facebook.com/v19.0/${pixelId}/events?access_token=${accessToken}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(metaRequestBody),
          }
        )
        metaResult = await metaRes.json()
        capiSent = metaRes.ok
      } catch (err: any) {
        console.warn('Meta CAPI fetch error:', err.message)
      }
    }

    // 2. TikTok Events API (server-side)
    const tiktokPixelId = process.env.TIKTOK_PIXEL_ID || process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID || 'DCRRMI3C77UFETKD7LEG'
    const tiktokAccessToken = process.env.TIKTOK_ACCESS_TOKEN || ''
    const tiktokTestCode = body.tiktokTestEventCode || process.env.TIKTOK_TEST_EVENT_CODE || ''
    const tiktokEventMap: Record<string, string> = {
      PageView: 'PageView',
      ViewContent: 'ViewContent',
      AddToCart: 'AddToCart',
      InitiateCheckout: 'InitiateCheckout',
      Purchase: 'CompletePayment',
      CompletePayment: 'CompletePayment',
    }
    const tiktokEventName = tiktokEventMap[eventName] || eventName

    let tiktokResult: any = null
    let tiktokSent = false

    if (tiktokAccessToken && tiktokPixelId) {
      try {
        const ttp = (userData?.ttp || req.cookies.get('_ttp')?.value || '').trim()
        const ttclid = (userData?.ttclid || req.cookies.get('ttclid')?.value || '').trim()
        const ttUser: Record<string, any> = {}
        if (clientIpAddress) ttUser.ip = clientIpAddress
        if (clientUserAgent) ttUser.user_agent = clientUserAgent
        if (ttp) ttUser.ttp = ttp
        if (ttclid) ttUser.ttclid = ttclid
        if (userData.email) ttUser.email = hashSha256(userData.email)
        if (userData.phone) ttUser.phone = hashPhone(userData.phone)

        const ttPayload: Record<string, any> = {
          event_source: 'web',
          event_source_id: tiktokPixelId,
          data: [
            {
              event: tiktokEventName,
              event_time: eventPayload.event_time,
              event_id: eventPayload.event_id,
              user: ttUser,
              page: {
                url: eventPayload.event_source_url,
              },
              properties: {
                currency: customData.currency || 'EUR',
                value: Number(customData.value || 0),
                ...(customData.order_id ? { order_id: String(customData.order_id) } : {}),
                ...(customData.content_ids
                  ? {
                      contents: (Array.isArray(customData.content_ids)
                        ? customData.content_ids
                        : [customData.content_ids]
                      ).map((id: string) => ({
                        content_id: String(id),
                        content_type: customData.content_type || 'product',
                        ...(customData.content_name ? { content_name: customData.content_name } : {}),
                      })),
                    }
                  : {}),
              },
            },
          ],
        }
        if (tiktokTestCode) {
          ttPayload.test_event_code = tiktokTestCode
        }

        const ttRes = await fetch('https://business-api.tiktok.com/open_api/v1.3/event/track/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Access-Token': tiktokAccessToken,
          },
          body: JSON.stringify(ttPayload),
        })
        tiktokResult = await ttRes.json()
        tiktokSent = ttRes.ok && tiktokResult?.code === 0
      } catch (err: any) {
        console.warn('TikTok Events API fetch error:', err.message)
      }
    }

    const res = NextResponse.json({
      success: true,
      eventName,
      eventId: eventPayload.event_id,
      capiConfigured: Boolean(accessToken),
      capiSent,
      metaResponse: metaResult,
      tiktokConfigured: Boolean(tiktokAccessToken),
      tiktokSent,
      tiktokResponse: tiktokResult,
    })

    // Définir des cookies HTTP 1st-party pour pérenniser fbc et fbp contre les blocages Safari ITP
    if (fbc) {
      res.cookies.set('_fbc', fbc, {
        maxAge: 90 * 24 * 60 * 60,
        path: '/',
        sameSite: 'lax',
      })
    }
    if (fbp) {
      res.cookies.set('_fbp', fbp, {
        maxAge: 90 * 24 * 60 * 60,
        path: '/',
        sameSite: 'lax',
      })
    }

    return res
  } catch (error: any) {
    console.error('Conversions API route error:', error)
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 })
  }
}
