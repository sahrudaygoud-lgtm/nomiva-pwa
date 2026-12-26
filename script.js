
document.addEventListener("DOMContentLoaded", () => {
  console.log("NOMIVA is ready!");

  const bookingForm = document.querySelector("#booking-form");

  if (bookingForm) {
    bookingForm.addEventListener("submit", () => {
      console.log("NOMIVA booking submitted");
    });
  }
});
