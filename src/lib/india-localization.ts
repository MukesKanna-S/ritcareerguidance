/**
 * India localization utilities
 * - Currency: INR (₹)
 * - Phone: +91 format
 * - Date: DD MMM YYYY (IST timezone)
 * - Timezone: Asia/Kolkata
 */

// Format currency in INR
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

// Format salary range
export function formatSalaryRange(min: number, max: number): string {
  return `${formatINR(min)} - ${formatINR(max)} / yr`
}

// Format phone number (validate and format to +91)
export function formatPhone(phone: string): string {
  // Remove all non-digits
  const digits = phone.replace(/\D/g, '')
  
  // If starts with 91, keep it
  if (digits.startsWith('91') && digits.length === 12) {
    return `+${digits}`
  }
  
  // If 10 digits, assume Indian number
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`
  }
  
  // Return as-is if already formatted
  if (phone.startsWith('+91')) {
    return phone
  }
  
  return phone
}

// Validate Indian phone number
export function validateIndianPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '')
  return digits.length === 10 || (digits.length === 12 && digits.startsWith('91'))
}

// Format date in DD MMM YYYY (IST)
export function formatDateIST(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(d)
}

// Format date-time in IST
export function formatDateTimeIST(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d)
}

// Get IST timezone offset
export function getISTOffset(): string {
  return 'Asia/Kolkata'
}

// Indian companies list (for seeding/validation)
export const INDIAN_COMPANIES = [
  'TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra',
  'Reliance', 'Flipkart', 'Paytm', 'Ola', 'Zomato',
  'L&T', "Byju's", 'Swiggy', 'Razorpay', 'PhonePe',
  'Zoho', 'Freshworks', 'Cred', 'Unacademy', 'Vedantu',
  'Mahindra', 'Tata Motors', 'Bajaj', 'Adani', 'Jio',
]

// Indian cities (for job locations)
export const INDIAN_CITIES = [
  'Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai',
  'Pune', 'Kolkata', 'Ahmedabad', 'Gurgaon', 'Noida',
  'Remote', 'Hybrid',
]

