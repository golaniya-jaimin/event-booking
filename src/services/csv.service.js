const createCsvWriter = require('csv-writer').createObjectCsvStringifier;

exports.bookingsToCSV = async (bookings) => {
  const csvWriter = createCsvWriter({
    header: [
      { id: 'bookingId', title: 'Booking ID' },
      { id: 'userName', title: 'User Name' },
      { id: 'userEmail', title: 'User Email' },
      { id: 'eventName', title: 'Event Name' },
      { id: 'eventDate', title: 'Event Date' },
      { id: 'seats', title: 'Seats' },
      { id: 'bookedAt', title: 'Booked At' }
    ]
  });
  const records = bookings.map(b => ({
    bookingId: b._id.toString(),
    userName: b.user?.name || '',
    userEmail: b.user?.email || '',
    eventName: b.event?.name || '',
    eventDate: b.event?.date ? new Date(b.event.date).toISOString() : '',
    seats: b.seats,
    bookedAt: b.bookedAt.toISOString()
  }));
  // csv-writer returns headers + records as string
  const header = csvWriter.getHeaderString();
  const body = csvWriter.stringifyRecords(records);
  return header + body;
};
