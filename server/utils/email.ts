interface OrderConfirmation {
  id: string
  email: string
  name: string
  productName: string
  quantity: number
  quoteAmount?: number | null
}

function escapeHtml(value: string) {
  const replacements: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }
  return value.replace(/[&<>"']/g, (character) => replacements[character] || character)
}

export async function sendOrderConfirmationEmail(order: OrderConfirmation, confirmationAttempt: number) {
  const config = useRuntimeConfig()

  if (!config.resendApiKey || !config.emailFrom) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Order email is not configured. Set NUXT_RESEND_API_KEY and NUXT_EMAIL_FROM.'
    })
  }

  const name = escapeHtml(order.name)
  const productName = escapeHtml(order.productName)
  const quote = order.quoteAmount == null
    ? ''
    : `\nQuoted amount: ${new Intl.NumberFormat('en-ZM', { style: 'currency', currency: 'ZMW' }).format(order.quoteAmount)}`
  const quoteHtml = order.quoteAmount == null
    ? ''
    : `<p><strong>Quoted amount:</strong> ${escapeHtml(new Intl.NumberFormat('en-ZM', { style: 'currency', currency: 'ZMW' }).format(order.quoteAmount))}</p>`

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `order-confirmed/${order.id}/${confirmationAttempt}`
    },
    signal: AbortSignal.timeout(10_000),
    body: JSON.stringify({
      from: config.emailFrom,
      to: [order.email],
      ...(config.emailReplyTo ? { reply_to: config.emailReplyTo } : {}),
      subject: 'Your SURHUM AGRO order is confirmed',
      text: `Hello ${order.name},\n\nYour order has been confirmed.\n\nProduct: ${order.productName}\nQuantity: ${order.quantity}${quote}\n\nThank you for choosing SURHUM AGRO.`,
      html: `<div style="font-family:Arial,sans-serif;color:#243b2d;line-height:1.6"><h2 style="color:#173d2c">Your order is confirmed</h2><p>Hello ${name},</p><p>Your order has been confirmed by SURHUM AGRO.</p><p><strong>Product:</strong> ${productName}<br><strong>Quantity:</strong> ${order.quantity}</p>${quoteHtml}<p>Thank you for choosing SURHUM AGRO.</p></div>`
    })
  })

  if (!response.ok) {
    console.error('Order confirmation email provider returned status:', response.status)
    throw createError({
      statusCode: 502,
      statusMessage: 'The order was updated, but the confirmation email could not be sent.'
    })
  }
}

export async function sendPasswordResetEmail(email: string, resetUrl: string) {
  const config = useRuntimeConfig()

  if (!config.resendApiKey || !config.emailFrom) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Password reset email is not configured. Set NUXT_RESEND_API_KEY and NUXT_EMAIL_FROM.'
    })
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      'Content-Type': 'application/json'
    },
    signal: AbortSignal.timeout(10_000),
    body: JSON.stringify({
      from: config.emailFrom,
      to: [email],
      ...(config.emailReplyTo ? { reply_to: config.emailReplyTo } : {}),
      subject: 'Reset your SURHUM AGRO password',
      text: `We received a request to reset your SURHUM AGRO password. Use this link within 30 minutes:\n\n${resetUrl}\n\nIf you did not request a reset, you can ignore this email.`,
      html: `<div style="font-family:Arial,sans-serif;color:#243b2d;line-height:1.6"><h2 style="color:#173d2c">Reset your password</h2><p>We received a request to reset your SURHUM AGRO password.</p><p><a href="${escapeHtml(resetUrl)}" style="display:inline-block;background:#47733b;color:#fff;padding:12px 18px;text-decoration:none;border-radius:6px">Choose a new password</a></p><p>This link expires in 30 minutes. If you did not request a reset, you can ignore this email.</p></div>`
    })
  })

  if (!response.ok) {
    console.error('Password reset email provider returned status:', response.status)
    throw createError({ statusCode: 502, statusMessage: 'Could not send the password reset email. Please try again later.' })
  }
}
