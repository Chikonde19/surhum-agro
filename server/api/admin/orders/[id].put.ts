import { ObjectId } from 'mongodb'
import { requireAdmin } from '../../../utils/auth'
import { connectToDatabase } from '../../../utils/mongodb'
import { orderStatusSchema } from '../../../utils/adminSchemas'
import { sendOrderConfirmationEmail } from '../../../utils/email'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id') || ''
  const result = orderStatusSchema.safeParse(await readBody(event))
  if (!ObjectId.isValid(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid order update.' })
  }
  if (!result.success) {
    throw createError({ statusCode: 400, statusMessage: result.error.issues[0]?.message || 'Invalid order update.' })
  }

  const orders = (await connectToDatabase()).db.collection('orders')
  const orderId = new ObjectId(id)
  const order = await orders.findOne({ _id: orderId })
  if (!order) throw createError({ statusCode: 404, statusMessage: 'Order request not found.' })

  const shouldSendConfirmation = result.data.status === 'confirmed' && !order.confirmationEmailSentAt
  const confirmationAttempt = shouldSendConfirmation
    ? order.status === 'confirmed'
      ? order.confirmationEmailAttempt || 1
      : (order.confirmationEmailAttempt || 0) + 1
    : order.confirmationEmailAttempt
  const fieldsToSet: Record<string, unknown> = { ...result.data, updatedAt: new Date() }
  if (shouldSendConfirmation) {
    fieldsToSet.confirmationEmailStatus = 'pending'
    fieldsToSet.confirmationEmailAttempt = confirmationAttempt
    fieldsToSet.confirmationEmailQuoteAmount = order.status === 'confirmed'
      ? order.confirmationEmailQuoteAmount ?? result.data.quoteAmount
      : result.data.quoteAmount
  }

  await orders.updateOne(
    { _id: orderId },
    {
      $set: fieldsToSet,
      ...(result.data.status !== 'confirmed'
        ? { $unset: { confirmationEmailSentAt: '', confirmationEmailStatus: '', confirmationEmailError: '', confirmationEmailQuoteAmount: '' } }
        : {})
    }
  )

  if (shouldSendConfirmation) {
    try {
      await sendOrderConfirmationEmail({
        ...order,
        ...result.data,
        id: orderId.toString(),
        quoteAmount: order.status === 'confirmed'
          ? order.confirmationEmailQuoteAmount ?? result.data.quoteAmount
          : result.data.quoteAmount
      } as unknown as Parameters<typeof sendOrderConfirmationEmail>[0], confirmationAttempt)
      await orders.updateOne({ _id: orderId }, {
        $set: { confirmationEmailStatus: 'sent', confirmationEmailSentAt: new Date() },
        $unset: { confirmationEmailError: '' }
      })
      return { success: true, confirmationEmailSent: true, message: 'Order confirmed and customer email sent.' }
    } catch (error) {
      const failureMessage = error && typeof error === 'object' && 'statusMessage' in error
        ? String(error.statusMessage)
        : 'Email delivery failed.'
      await orders.updateOne({ _id: orderId }, {
        $set: {
          confirmationEmailStatus: 'failed',
          confirmationEmailError: failureMessage
        }
      })
      return {
        success: true,
        confirmationEmailSent: false,
        message: `Order confirmed, but the email was not sent. ${failureMessage} Save again after fixing the email settings to retry.`
      }
    }
  }

  return { success: true, message: 'Order request updated.' }
})