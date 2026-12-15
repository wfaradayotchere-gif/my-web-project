// Get the parts of the page we want to work with
const form = document.getElementById('reservationForm');
const roomSelect = document.getElementById('room');

// Make a paragraph to show the room price
const priceText = document.createElement('p');
roomSelect.parentElement.after(priceText);

// Make a paragraph to show the thank-you message
const message = document.createElement('p');
form.after(message);

// The price of each room (same as the table)
const prices = {
    'Single Standard': 4000,
    'Single Superior': 4500,
    'Double Standard': 5000,
    'Double Superior': 5600,
    'Twin Standard': 4600,
    'Twin Superior': 4800,
    'Family': 6000
};

// Show the price of the room that is selected
function showPrice() {
    const room = roomSelect.value;
    priceText.textContent = 'Price: $' + prices[room];
}

// Show it when the page loads, and again whenever the room changes
showPrice();
roomSelect.addEventListener('change', showPrice);

// When the form is submitted
form.addEventListener('submit', function (event) {
    event.preventDefault(); // stay on the page

    // Get the values the user typed
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const room = roomSelect.value;

    // Send the form to FormSubmit
    fetch('https://formsubmit.co/ajax/wfaradayotchere@gmail.com', {
        method: 'POST',
        body: new FormData(form)
    })
        .then(function () {
            message.textContent = 'Thank you, ' + name + '! Your reservation for a ' + room +
                ' room has been received. We will contact you at ' + email + ' for confirmation.';
            form.reset();
            showPrice();
        })
        .catch(function () {
            message.textContent = 'Sorry, something went wrong. Please try again.';
        });
});