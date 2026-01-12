export const WHATSAPP_CONFIG = {
  phoneNumber: '923055555555', // Owner's WhatsApp number (Pakistan)
  defaultMessage: 'Hello THE DECARATE, I would like to inquire about your services.',
  businessName: 'THE DECARATE Car Accessories'
}

export const generateWhatsAppLink = (params = {}) => {
  const {
    ownerPhone = WHATSAPP_CONFIG.phoneNumber,
    phone = WHATSAPP_CONFIG.phoneNumber,
    message = WHATSAPP_CONFIG.defaultMessage,
    name = '',
    email = '',
    carModel = '',
    service = ''
  } = params

  // Use ownerPhone if provided, otherwise fall back to phone parameter
  const recipientPhone = ownerPhone || phone

  // Format the message
  let formattedMessage = `*${WHATSAPP_CONFIG.businessName} - New Inquiry*\n\n`
  
  if (name) formattedMessage += `👤 *Name:* ${name}\n`
  if (email) formattedMessage += `📧 *Email:* ${email}\n`
  if (carModel) formattedMessage += `🚗 *Car Model:* ${carModel}\n`
  if (service) formattedMessage += `🔧 *Service:* ${service}\n`
  if (message) formattedMessage += `\n💬 *Message:*\n${message}\n\n📱 *Sent via Website*`

  // Encode for URL
  const encodedMessage = encodeURIComponent(formattedMessage.trim())
  
  return `https://wa.me/${recipientPhone}?text=${encodedMessage}`
}

export const validatePhoneNumber = (phone) => {
  // Basic validation - accepts +, numbers, and spaces
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

export const openWhatsApp = (params = {}) => {
  try {
    const url = generateWhatsAppLink(params)
    window.open(url, '_blank', 'noopener,noreferrer')
    return { success: true, url }
  } catch (error) {
    console.error('Error opening WhatsApp:', error)
    return { success: false, error: error.message }
  }
}

export const formatWhatsAppMessage = (data) => {
  const {
    name,
    phone,
    email,
    carModel,
    serviceType,
    message
  } = data

  return {
    phone: phone.replace(/\D/g, ''),
    message: `*NEW INQUIRY - THE DECARATE*\n
👤 Customer: ${name}
📱 Contact: ${phone}
📧 Email: ${email}
🚗 Vehicle: ${carModel}
🔧 Service: ${serviceType}
\n💬 Message:\n${message}\n\n📱 Sent via Website`
  }
}