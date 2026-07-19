/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Phone, Mail, User, MapPin, Notebook, Check, ChevronLeft, ChevronRight, Sparkles, Receipt, CalendarClock } from 'lucide-react';
import { pricingPackages } from '../data';

interface BookingFormProps {
  selectedPackageId: string;
  setSelectedPackageId: (id: string) => void;
}

export default function BookingForm({ selectedPackageId, setSelectedPackageId }: BookingFormProps) {
  const [step, setStep] = useState(1);
  const [eventType, setEventType] = useState('Wedding');
  const [selectedDate, setSelectedDate] = useState<string>('');
  
  // Customer details
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');

  // Calendar State
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(7); // August (0-indexed is July but we use 1-based for simple matching: 7 = July, 8 = August)
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [generatedBookingId, setGeneratedBookingId] = useState('');

  // Pre-configured unavailable dates (fully booked wedding weekends, holidays in 2026 July/August)
  const unavailableDates = [
    '2026-07-04', // Holiday
    '2026-07-11', '2026-07-12', // Fully booked weekend
    '2026-07-18', // Today / past
    '2026-07-25', '2026-07-26', // Fully booked weekend
    '2026-08-01', '2026-08-02',
    '2026-08-15', '2026-08-16',
    '2026-08-29'
  ];

  // Helper to ensure preset package is selected when updated from parent
  useEffect(() => {
    if (selectedPackageId) {
      setStep(2); // Auto jump to package step or keep at 1 but highlight
    }
  }, [selectedPackageId]);

  const eventTypes = [
    'Wedding Photography',
    'Pre-Wedding Shoot',
    'Baby Shoot',
    'Maternity Session',
    'Birthday Events',
    'Corporate Events'
  ];

  const handleNextStep = () => {
    if (step === 1 && !eventType) return;
    if (step === 2 && !selectedPackageId) return;
    if (step === 3 && !selectedDate) return;
    if (step === 4) {
      if (!name || !phone || !email || !location) {
        alert('Please fill out all required customer details.');
        return;
      }
    }
    setStep((prev) => prev + 1);
  };

  const handlePrevStep = () => {
    setStep((prev) => prev - 1);
  };

  const handleConfirmBooking = () => {
    // Generate a random high-end booking ID
    const randomId = 'HALO-' + Math.floor(100000 + Math.random() * 900000);
    setGeneratedBookingId(randomId);
    setBookingConfirmed(true);
  };

  const handleReset = () => {
    setStep(1);
    setEventType('Wedding Photography');
    setSelectedPackageId('');
    setSelectedDate('');
    setName('');
    setPhone('');
    setEmail('');
    setLocation('');
    setNotes('');
    setBookingConfirmed(false);
    setGeneratedBookingId('');
  };

  // Simple Custom Calendar builder for August 2026 / July 2026
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month - 1, 1).getDay(); // 0 is Sunday
  };

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayIndex = getFirstDayOfMonth(currentYear, currentMonth);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    if (currentMonth === 1) {
      setCurrentMonth(12);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 12) {
      setCurrentMonth(1);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const currentPkgDetails = pricingPackages.find((p) => p.id === selectedPackageId);

  return (
    <section id="book" className="py-24 bg-white dark:bg-matte-dark transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.25em] text-gold font-semibold animate-pulse"
          >
            Secured Placements
          </motion.span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mt-3">
            Book An Appointment
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mt-4" />
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 font-light max-w-xl mx-auto">
            Design your ideal package and lock in our calendar. Secure offline booking with swift editorial planning.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white/60 dark:bg-white/[0.03] backdrop-blur-md rounded-3xl border border-black/10 dark:border-white/10 p-6 sm:p-10 shadow-xl overflow-hidden relative">
          
          {bookingConfirmed ? (
            /* Booking Confirmed State Screen */
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-8"
              id="booking-success-receipt"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold/10 text-gold mb-6 border border-gold/30">
                <Sparkles size={38} className="animate-spin-slow" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-gray-900 dark:text-white">
                Commission Confirmed!
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto mt-2 font-light">
                Your luxury photography session has been logged. Our design staff will reach out in 24 hours to begin your aesthetic moodboard.
              </p>

              {/* Receipt card */}
              <div className="bg-white dark:bg-matte-dark max-w-md mx-auto rounded-2xl border border-gray-100 dark:border-white/10 p-6 my-8 text-left shadow-lg relative">
                <div className="absolute top-0 right-0 p-4 text-gold/25">
                  <Receipt size={64} />
                </div>
                <h4 className="text-xs uppercase tracking-widest text-gold font-bold mb-4 border-b border-gray-100 dark:border-white/10 pb-3 flex items-center justify-between">
                  <span>HALO STUDIO RECIEPT</span>
                  <span className="text-[10px] text-gray-400 font-sans font-normal">{generatedBookingId}</span>
                </h4>
                
                <div className="space-y-3.5 text-sm text-gray-700 dark:text-gray-300">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-400 uppercase">Customer Name</span>
                    <span className="font-medium text-gray-900 dark:text-white">{name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-400 uppercase">Selected Event</span>
                    <span className="font-medium text-gray-900 dark:text-white">{eventType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-400 uppercase">Selected Package</span>
                    <span className="font-medium text-gold">{currentPkgDetails?.name} Bundle</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-400 uppercase">Scheduled Date</span>
                    <span className="font-medium text-gray-900 dark:text-white flex items-center">
                      <CalendarIcon size={14} className="text-gold mr-1.5" />
                      {selectedDate}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-400 uppercase">Studio Location</span>
                    <span className="font-medium text-gray-900 dark:text-white">{location}</span>
                  </div>
                  <div className="border-t border-dashed border-gray-200 dark:border-white/15 pt-4 flex justify-between items-baseline font-serif">
                    <span className="text-base text-gray-800 dark:text-gray-200 font-bold">Estimated Cost</span>
                    <span className="text-2xl text-gold font-extrabold">{currentPkgDetails?.price}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="px-8 py-3.5 rounded-full bg-gold hover:bg-gold-dark text-black font-semibold text-xs uppercase tracking-widest transition-all shadow-md"
              >
                Schedule Another Commission
              </button>
            </motion.div>
          ) : (
            /* Wizard steps */
            <div>
              {/* Stepper Progress bar */}
              <div className="flex items-center justify-between mb-10 max-w-md mx-auto">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center flex-grow last:flex-grow-0">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        step === i
                          ? 'bg-gold text-black scale-110 shadow-md shadow-gold/25'
                          : step > i
                          ? 'bg-gold/20 text-gold border border-gold/30'
                          : 'bg-gray-200 dark:bg-matte-gray text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {step > i ? <Check size={14} className="stroke-[3]" /> : i}
                    </div>
                    {i < 5 && (
                      <div
                        className={`h-0.5 flex-grow mx-2 transition-colors ${
                          step > i ? 'bg-gold/40' : 'bg-gray-200 dark:bg-matte-gray'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="min-h-[300px]">
                {/* STEP 1: Select Event Type */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="font-serif text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Step 1: Select Event Type
                    </h3>
                    <p className="text-xs text-gray-400 mb-6 font-light">
                      Which photographic canvas would you like us to capture?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {eventTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setEventType(type)}
                          className={`p-4 rounded-xl text-left border text-sm transition-all flex items-center justify-between ${
                            eventType === type
                              ? 'bg-gold/10 border-gold text-gold font-semibold'
                              : 'bg-white dark:bg-matte-dark border-gray-100 dark:border-white/5 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-white/10'
                          }`}
                        >
                          <span>{type}</span>
                          {eventType === type && (
                            <div className="w-5 h-5 rounded-full bg-gold text-black flex items-center justify-center">
                              <Check size={12} className="stroke-[3]" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: Choose Package */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="font-serif text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Step 2: Choose Investment Package
                    </h3>
                    <p className="text-xs text-gray-400 mb-6 font-light">
                      Select the tier of creative excellence that aligns with your timeline.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {pricingPackages.map((pkg) => (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setSelectedPackageId(pkg.id)}
                          className={`p-5 rounded-2xl text-left border transition-all flex flex-col justify-between ${
                            selectedPackageId === pkg.id
                              ? 'bg-gold/10 border-gold text-gold font-semibold ring-1 ring-gold/30'
                              : 'bg-white dark:bg-matte-dark border-gray-100 dark:border-white/5 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-white/15'
                          }`}
                        >
                          <div>
                            <div className="flex justify-between items-center w-full">
                              <span className="font-serif text-lg font-bold">{pkg.name}</span>
                              {selectedPackageId === pkg.id && <Check size={16} className="text-gold" />}
                            </div>
                            <span className="text-2xl font-bold font-serif text-gold block mt-2">{pkg.price}</span>
                          </div>
                          
                          <div className="mt-4 pt-3 border-t border-gray-100 dark:border-white/5 w-full text-xs font-light text-gray-400">
                            <span>{pkg.hours} Hours • {pkg.photos.split(' ')[0]} Photos</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: Choose Date (Custom Calendar) */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="font-serif text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Step 3: Select Available Session Date
                    </h3>
                    <p className="text-xs text-gray-400 mb-6 font-light">
                      Choose from open sessions. Weekend placements fill up rapidly. Greyed out dates are unavailable.
                    </p>

                    {/* Interactive Calendar Body */}
                    <div className="bg-white dark:bg-matte-dark rounded-2xl border border-gray-100 dark:border-white/10 p-5 max-w-md mx-auto">
                      <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100 dark:border-white/10">
                        <h4 className="font-serif text-base font-bold text-gray-900 dark:text-white flex items-center">
                          <CalendarClock size={16} className="text-gold mr-2" />
                          <span>{monthNames[currentMonth - 1]} {currentYear}</span>
                        </h4>
                        <div className="flex space-x-1.5">
                          <button
                            type="button"
                            onClick={handlePrevMonth}
                            className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-matte-gray text-gray-500"
                          >
                            <ChevronLeft size={18} />
                          </button>
                          <button
                            type="button"
                            onClick={handleNextMonth}
                            className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-matte-gray text-gray-500"
                          >
                            <ChevronRight size={18} />
                          </button>
                        </div>
                      </div>

                      {/* Day Labels Row */}
                      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                        <span>Su</span>
                        <span>Mo</span>
                        <span>Tu</span>
                        <span>We</span>
                        <span>Th</span>
                        <span>Fr</span>
                        <span>Sa</span>
                      </div>

                      {/* Grid numbers */}
                      <div className="grid grid-cols-7 gap-1">
                        {/* Pre-spaces for first day */}
                        {Array.from({ length: firstDayIndex }).map((_, index) => (
                          <div key={`empty-${index}`} className="aspect-square" />
                        ))}

                        {/* Calendar Day Items */}
                        {Array.from({ length: daysInMonth }).map((_, dayIndex) => {
                          const dayNum = dayIndex + 1;
                          const formattedMonth = String(currentMonth).padStart(2, '0');
                          const formattedDay = String(dayNum).padStart(2, '0');
                          const cellDateString = `${currentYear}-${formattedMonth}-${formattedDay}`;
                          const isUnavailable = unavailableDates.includes(cellDateString);
                          const isSelected = selectedDate === cellDateString;

                          return (
                            <button
                              key={`day-${dayNum}`}
                              type="button"
                              disabled={isUnavailable}
                              onClick={() => setSelectedDate(cellDateString)}
                              className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium relative transition-all ${
                                isSelected
                                  ? 'bg-gold text-black font-extrabold shadow-md scale-110 z-10'
                                  : isUnavailable
                                  ? 'bg-gray-100 dark:bg-matte-black/50 text-gray-300 dark:text-gray-600 cursor-not-allowed line-through'
                                  : 'hover:bg-gold/20 text-gray-800 dark:text-gray-200'
                              }`}
                            >
                              <span>{dayNum}</span>
                              {isUnavailable && (
                                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-red-400" />
                              )}
                              {!isUnavailable && !isSelected && (
                                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-green-400/40" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Show selected date text block */}
                    {selectedDate && (
                      <div className="mt-4 text-center">
                        <span className="text-xs bg-gold/15 text-gold font-bold py-1.5 px-4 rounded-full border border-gold/20 inline-flex items-center">
                          <CalendarIcon size={12} className="mr-1.5" />
                          Selected Date: {selectedDate}
                        </span>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* STEP 4: Customer Details */}
                {step === 4 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="font-serif text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Step 4: Customer Coordination Details
                    </h3>
                    <p className="text-xs text-gray-400 mb-6 font-light">
                      Provide contact credentials so we can customize your briefing agenda.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1">
                          Full Name *
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                          <input
                            type="text"
                            required
                            placeholder="Genevieve Laroche"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-white dark:bg-matte-dark border border-gray-100 dark:border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-950 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gold"
                          />
                        </div>
                      </div>

                      {/* Phone input */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1">
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                          <input
                            type="tel"
                            required
                            placeholder="+1 (555) 019-2834"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full bg-white dark:bg-matte-dark border border-gray-100 dark:border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-950 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gold"
                          />
                        </div>
                      </div>

                      {/* Email input */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                          <input
                            type="email"
                            required
                            placeholder="genevieve@vogue.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-white dark:bg-matte-dark border border-gray-100 dark:border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-950 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gold"
                          />
                        </div>
                      </div>

                      {/* Location input */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1">
                          Session Location *
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                          <input
                            type="text"
                            required
                            placeholder="San Francisco, CA or Destination"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="w-full bg-white dark:bg-matte-dark border border-gray-100 dark:border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-950 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gold"
                          />
                        </div>
                      </div>

                      {/* Special Notes */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1">
                          Creative Notes / Aesthetic Requests
                        </label>
                        <div className="relative">
                          <Notebook className="absolute left-3.5 top-3 text-gray-400" size={16} />
                          <textarea
                            placeholder="E.g., dynamic sunset angles, monochrome silhouettes, vintage film noise vibe..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows={3}
                            className="w-full bg-white dark:bg-matte-dark border border-gray-100 dark:border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-950 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gold"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 5: Booking Summary */}
                {step === 5 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="font-serif text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Step 5: Review & Submit Commission
                    </h3>
                    <p className="text-xs text-gray-400 mb-6 font-light">
                      Double-check your selected deliverables and contact credentials.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white dark:bg-matte-dark p-6 rounded-2xl border border-gray-100 dark:border-white/10 shadow-md">
                      <div>
                        <h4 className="text-[10px] uppercase tracking-widest text-gold font-bold mb-3 border-b border-gray-100 dark:border-white/10 pb-1">
                          Product Specifications
                        </h4>
                        <ul className="space-y-2.5 text-xs text-gray-600 dark:text-gray-300">
                          <li className="flex justify-between">
                            <span className="text-gray-400">Event Class:</span>
                            <span className="font-semibold text-gray-900 dark:text-white">{eventType}</span>
                          </li>
                          <li className="flex justify-between">
                            <span className="text-gray-400">Selected Package:</span>
                            <span className="font-semibold text-gold">{currentPkgDetails?.name} Bundle</span>
                          </li>
                          <li className="flex justify-between">
                            <span className="text-gray-400">Total Hours:</span>
                            <span className="font-semibold text-gray-900 dark:text-white">{currentPkgDetails?.hours} Hours Coverage</span>
                          </li>
                          <li className="flex justify-between">
                            <span className="text-gray-400">Deliverables:</span>
                            <span className="font-semibold text-gray-900 dark:text-white">{currentPkgDetails?.photos}</span>
                          </li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-[10px] uppercase tracking-widest text-gold font-bold mb-3 border-b border-gray-100 dark:border-white/10 pb-1">
                          Logistical Details
                        </h4>
                        <ul className="space-y-2.5 text-xs text-gray-600 dark:text-gray-300">
                          <li className="flex justify-between">
                            <span className="text-gray-400">Name:</span>
                            <span className="font-semibold text-gray-900 dark:text-white">{name}</span>
                          </li>
                          <li className="flex justify-between">
                            <span className="text-gray-400">Target Date:</span>
                            <span className="font-semibold text-gold flex items-center">
                              <CalendarIcon size={12} className="mr-1" />
                              {selectedDate}
                            </span>
                          </li>
                          <li className="flex justify-between">
                            <span className="text-gray-400">Location:</span>
                            <span className="font-semibold text-gray-900 dark:text-white">{location}</span>
                          </li>
                          <li className="flex justify-between">
                            <span className="text-gray-400">Aesthetic Notes:</span>
                            <span className="font-semibold text-gray-900 dark:text-white truncate max-w-[150px]">{notes || 'None'}</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 p-4 rounded-xl bg-gold/10 border border-gold/30 text-center text-xs font-serif text-gray-900 dark:text-white font-medium">
                      <span>Total Estimated Cost: </span>
                      <span className="text-gold text-lg font-bold ml-1.5">{currentPkgDetails?.price}</span>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Form Navigation Controls */}
              <div className="flex justify-between items-center mt-10 pt-6 border-t border-gray-200 dark:border-white/5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="flex items-center space-x-1 py-2 px-5 rounded-full hover:bg-gray-200 dark:hover:bg-matte-gray text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-300 transition-colors"
                  >
                    <ChevronLeft size={14} />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 5 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    disabled={
                      (step === 1 && !eventType) ||
                      (step === 2 && !selectedPackageId) ||
                      (step === 3 && !selectedDate)
                    }
                    className="flex items-center space-x-1 py-3 px-6 rounded-full bg-matte-black text-white hover:bg-gold hover:text-black dark:bg-white dark:text-black dark:hover:bg-gold dark:hover:text-black transition-all font-semibold uppercase tracking-widest text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>Next step</span>
                    <ChevronRight size={14} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleConfirmBooking}
                    className="py-3.5 px-8 rounded-full bg-gold hover:bg-gold-dark text-black font-extrabold uppercase tracking-widest text-xs transition-all duration-300 shadow-md shadow-gold/25 cursor-pointer"
                  >
                    Confirm Booking
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
