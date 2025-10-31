export default class TripFormView {
  constructor(onSubmit) {
    this.onSubmit = onSubmit;
    this.form = document.querySelector("#trip-form");
    this.destination = document.querySelector("#trip-destination");
    this.date = document.querySelector("#trip-date");
    this.notes = document.querySelector("#trip-notes");
    this.status = document.getElementsByName("trip-status");

    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleSubmit();
    });
  }

  handleSubmit() {
    const status = Array.from(this.status).find((r) => r.checked)?.value;
    const trip = {
      destination: this.destination.value.trim(),
      date: this.date.value,
      notes: this.notes.value.trim(),
      status,
    };
    if (!trip.destination || !trip.date || !status) return;
    this.onSubmit(trip);
    this.form.reset();
  }
}
