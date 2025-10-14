// Load saved bookings from localStorage
function loadBookings() {
  const bookings = localStorage.getItem('bookings');
  return bookings ? JSON.parse(bookings) : [];
}

// Save new booking to localStorage
function saveBooking(booking) {
  const bookings = loadBookings();
  bookings.push(booking);
  localStorage.setItem('bookings', JSON.stringify(bookings));
}

// Render booking list
function renderBookings() {
  const bookingList = document.getElementById('bookingList');
  const bookings = loadBookings();
  bookingList.innerHTML = '';

  if (bookings.length === 0) {
    bookingList.innerHTML = '<p>Hozircha bronlar mavjud emas.</p>';
    return;
  }

  bookings.forEach(booking => {
    const div = document.createElement('div');
    div.classList.add('booking-item');
    div.innerHTML = `
      <p><strong>${booking.name}</strong></p>
      <p>Email: ${booking.email}</p>
      <p>Sana: ${booking.date} Vaqt: ${booking.time}</p>
      <p>Mehmonlar soni: ${booking.guests}</p>
      <p>Holat: ${booking.occasion || 'Yok'} </p>
      <p>Qo'shimcha: ${booking.notes || 'Yo‘q'}</p>
    `;
    bookingList.appendChild(div);
  });
}

// Validate form inputs
function validateForm(name, email, date, time, guests) {
  if (!name || !email || !date || !time || !guests) {
    return 'Barcha maydonlarni to\'ldirishingiz kerak.';
  }
  return '';
}

// Handle form submission
document.getElementById('bookingForm').addEventListener('submit', function (e) {
  e.preventDefault();

  // Get form values
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const guests = document.getElementById('guests').value;
  const occasion = document.getElementById('occasion').value;
  const notes = document.getElementById('notes').value;

  // Validate form data
  const errorMessage = validateForm(name, email, date, time, guests);

  if (errorMessage) {
    document.getElementById('formMessages').innerText = errorMessage;
    return;
  }

  // Save the booking
  const booking = { name, email, date, time, guests, occasion, notes };
  saveBooking(booking);

  // Clear form and render updated list
  document.getElementById('bookingForm').reset();
  renderBookings();

  // Show success message
  document.getElementById('formMessages').innerText = 'Broningiz muvaffaqiyatli amalga oshirildi!';
});

// Initialize the page by loading saved bookings
renderBookings();
