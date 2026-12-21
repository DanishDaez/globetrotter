const bookingForm = document.getElementById("booking-preview");
const checkIn = document.getElementById("booking-check-in");
const checkOut = document.getElementById("booking-check-out");
const guests = document.getElementById("booking-guests");
const result = document.getElementById("booking-result");
const oneDay = 24 * 60 * 60 * 1000;
const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

const now = new Date();
const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
const dateInputValue = timestamp => new Date(timestamp).toISOString().slice(0, 10);

function updateCheckoutMinimum() {
    checkOut.min = checkIn.value
        ? dateInputValue(checkIn.valueAsNumber + oneDay)
        : dateInputValue(today + oneDay);
}

checkIn.min = dateInputValue(today);
checkIn.value = dateInputValue(today + 7 * oneDay);
checkOut.value = dateInputValue(today + 9 * oneDay);
updateCheckoutMinimum();

checkIn.addEventListener("input", updateCheckoutMinimum);
bookingForm.addEventListener("input", () => {
    result.textContent = "";
});

bookingForm.addEventListener("submit", event => {
    event.preventDefault();
    const nights = (checkOut.valueAsNumber - checkIn.valueAsNumber) / oneDay;
    const guestCount = guests.valueAsNumber;
    const subtotal = currency.format(nights * Number(bookingForm.dataset.nightlyPrice));
    result.textContent = `${nights} ${nights === 1 ? "night" : "nights"} · ${guestCount} ${guestCount === 1 ? "guest" : "guests"} · ${subtotal} before taxes.`;
});

bookingForm.querySelector("button").disabled = false;
