import { db } from '../config/firebase.js';
import { v4 as uuidv4 } from 'uuid';

export class BookingAgent {
  async simulate(provider, intentData) {
    const bookingId = `BKG_${uuidv4().slice(0, 8)}`;
    
    // Parse time preference to generate slot
    const slot = this.generateTimeSlot(intentData.timePreference);
    
    // Create booking record
    const booking = {
      bookingId,
      providerId: provider.id,
      providerName: provider.name,
      serviceType: intentData.serviceType,
      location: intentData.location,
      scheduledTime: slot.datetime,
      slotLabel: slot.label,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      userInput: intentData.rawInput,
      estimatedDuration: '2 hours'
    };

    // Save to Firebase (simulation)
    await db.collection('bookings').doc(bookingId).set(booking);

    // Generate confirmation message
    const confirmationMessage = this.generateConfirmation(booking, provider);

    // Update provider availability (simulation)
    await this.updateProviderAvailability(provider.id, slot.datetime);

    return {
      bookingId,
      booking,
      confirmationMessage,
      simulatedActions: [
        'Booking record created in database',
        'Provider availability updated',
        'Confirmation SMS queued for delivery',
        'Payment gateway notified (mock)'
      ]
    };
  }

  generateTimeSlot(timePreference) {
    const now = new Date();
    let targetDate = new Date();
    let label = '';

    if (timePreference.includes('tomorrow') || timePreference.includes('kal')) {
      targetDate.setDate(now.getDate() + 1);
      
      if (timePreference.includes('morning') || timePreference.includes('subah')) {
        targetDate.setHours(10, 0, 0);
        label = 'Tomorrow 10:00 AM';
      } else {
        targetDate.setHours(14, 0, 0);
        label = 'Tomorrow 2:00 PM';
      }
    } else if (timePreference.includes('today') || timePreference.includes('aaj')) {
      if (timePreference.includes('evening') || timePreference.includes('sham')) {
        targetDate.setHours(18, 0, 0);
        label = 'Today 6:00 PM';
      } else {
        targetDate.setHours(now.getHours() + 2, 0, 0);
        label = `Today ${(now.getHours() + 2) % 12 || 12}:00 ${now.getHours() + 2 >= 12 ? 'PM' : 'AM'}`;
      }
    } else {
      targetDate.setDate(now.getDate() + 2);
      targetDate.setHours(10, 0, 0);
      label = 'Day after tomorrow 10:00 AM';
    }

    return {
      datetime: targetDate.toISOString(),
      label
    };
  }

  generateConfirmation(booking, provider) {
    return {
      english: `✅ Booking Confirmed!\n\nBooking ID: ${booking.bookingId}\nService: ${booking.serviceType}\nProvider: ${provider.name}\nTime: ${booking.slotLabel}\nLocation: ${booking.location}\n\nContact: ${provider.phone}`,
      urdu: `✅ بکنگ کنفرم ہو گئی!\n\nبکنگ نمبر: ${booking.bookingId}\nخدمت: ${booking.serviceType}\nکاریگر: ${provider.name}\nوقت: ${booking.slotLabel}\nجگہ: ${booking.location}\n\nرابطہ: ${provider.phone}`
    };
  }

  async updateProviderAvailability(providerId, bookedSlot) {
    // Simulate updating provider's calendar
    await db.collection('provider_availability').add({
      providerId,
      bookedSlot,
      status: 'booked',
      timestamp: new Date().toISOString()
    });
  }
}
