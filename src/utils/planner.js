export const destinations = [
  'Munnar',
  'Ooty',
  'Kodaikanal',
  'Alleppey',
  'Tirupati',
  'Sabarimala',
  'Other / Custom',
];
export const tripTypes = [
  'Family',
  'Group',
  'Pilgrimage',
  'Business',
  'Customized',
];
export const vehicleOptions = [
  'No preference',
  'Van – 20 Seater',
  'Tempo Traveller – 14 Seater',
  'Toyota Innova',
  'Toyota Innova Crysta',
  'Chevrolet Tavera',
  'Toyota Etios',
  'Swift Dzire',
];
export function localDate() {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-');
}
export function validateStep(step, data, today = localDate()) {
  const errors = {};
  if (step === 1) {
    if (!data.start?.trim()) errors.start = 'Enter a starting location.';
    if (!data.destination?.trim()) errors.destination = 'Enter a destination.';
    if (!data.departure || data.departure < today)
      errors.departure = 'Choose today or a future date.';
    if (data.returnDate && data.returnDate < data.departure)
      errors.returnDate = 'Return must be on or after departure.';
    if (!data.type) errors.type = 'Select a trip type.';
  }
  if (step === 2) {
    const adults = Number(data.adults),
      children = Number(data.children);
    if (!Number.isInteger(adults) || adults < 1 || adults > 100)
      errors.adults = 'Enter 1–100 adults.';
    if (!Number.isInteger(children) || children < 0 || children > 100)
      errors.children = 'Enter 0–100 children.';
  }
  if (step === 4) {
    if (!data.name?.trim()) errors.name = 'Enter a name for the preview.';
    if (!/^\+?[\d\s()-]{7,20}$/.test(data.phone || ''))
      errors.phone = 'Enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || ''))
      errors.email = 'Enter a valid email.';
  }
  return errors;
}
export function enquiryMessage(d) {
  return [
    'BISMI trip enquiry · Demo preview',
    'Starting from: ' + d.start,
    'Destination: ' + d.destination,
    'Departure: ' + d.departure,
    'Return: ' + (d.returnDate || 'Flexible'),
    'Trip type: ' + d.type,
    'Travellers: ' + d.adults + ' adults, ' + d.children + ' children',
    'Vehicle: ' + d.vehicle,
    'Accommodation: ' + (d.accommodation || 'No preference'),
    'Budget: ' + (d.budget || 'Not specified'),
    'Requirements: ' + (d.requirements || 'None'),
    'Name: ' + d.name,
    'Phone: ' + d.phone,
    'Email: ' + d.email,
    'Notes: ' + (d.notes || 'None'),
  ].join('\n');
}
