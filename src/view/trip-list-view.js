import TripItemView from "./trip-item-view.js";

export default class TripListView {
  constructor() {
    this.container = document.querySelector("#trip-list");
  }

  renderTrips(trips, handlers) {
    this.container.innerHTML = "";

    trips.forEach((trip) => {
      const itemView = new TripItemView(trip, handlers);
      this.container.appendChild(itemView.getElement());
    });
  }

  replaceTripElement(oldEl, newEl) {
    if (oldEl && newEl) {
      this.container.replaceChild(newEl, oldEl);
    }
  }

}
