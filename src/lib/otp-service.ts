import { BaseCrudService } from '@/integrations';

interface MonthlyOTP {
  _id: string;
  monthYear?: Date | string;
  otpCode?: string;
  validUntil?: Date | string;
  isActive?: boolean;
  lastUpdatedBy?: string;
  lastUpdatedDate?: Date | string;
  _createdDate?: Date;
  _updatedDate?: Date;
}

/**
 * Get the current month's OTP
 */
export async function getCurrentMonthOTP(): Promise<MonthlyOTP | null> {
  try {
    const currentDate = new Date();
    const currentMonthStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const currentMonthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0, 23, 59, 59);

    const allOTPs = await BaseCrudService.getAll<MonthlyOTP>('monthlyotps');
    
    const currentOTP = allOTPs.items.find(otp => {
      if (!otp.monthYear || !otp.isActive) return false;
      
      const otpDate = new Date(otp.monthYear);
      return otpDate >= currentMonthStart && otpDate <= currentMonthEnd;
    });

    return currentOTP || null;
  } catch (error) {
    console.error('Error fetching current month OTP:', error);
    return null;
  }
}

/**
 * Verify if the provided OTP matches the current month's OTP
 */
export async function verifyOTP(providedOTP: string): Promise<boolean> {
  try {
    const currentOTP = await getCurrentMonthOTP();
    
    if (!currentOTP || !currentOTP.otpCode) {
      console.error('No active OTP found for current month');
      return false;
    }

    // Check if OTP is still valid (not expired)
    if (currentOTP.validUntil) {
      const validUntilDate = new Date(currentOTP.validUntil);
      if (new Date() > validUntilDate) {
        console.error('OTP has expired');
        return false;
      }
    }

    // Compare OTPs (case-insensitive)
    return providedOTP.trim().toUpperCase() === currentOTP.otpCode.trim().toUpperCase();
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return false;
  }
}

/**
 * Get the current month and year as a formatted string
 */
export function getCurrentMonthYear(): string {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  const currentDate = new Date();
  const monthName = months[currentDate.getMonth()];
  const year = currentDate.getFullYear();
  
  return `${monthName} ${year}`;
}
