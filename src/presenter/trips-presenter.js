import TripFormView from "../view/trip-form-view.js";
import TripListView from "../view/trip-list-view.js";
import TripItemView from "../view/trip-item-view.js";

export default class TripsPresenter {
  constructor(tripsModel) {
    this.tripsModel = tripsModel;
    this.listView = new TripListView();
    this.formView = new TripFormView(this.handleAddTrip.bind(this));

    this.filterInput = document.querySelector("#date-filter");
    this.completedCheckbox = document.querySelector("#completed-filter");

    this.tripsModel.addObserver(this.render.bind(this));
    this.filterInput.addEventListener("change", this.render.bind(this));
    this.completedCheckbox.addEventListener("change", this.render.bind(this));
  }

  init() {
    this.render();
  }

  render() {
    const dateFilter = this.filterInput.value;
    const showCompleted = this.completedCheckbox.checked;
    const filteredTrips = this.tripsModel.filterTrips(dateFilter, showCompleted);

    this.listView.renderTrips(filteredTrips, {
      onDelete: this.handleDeleteTrip.bind(this),
      onEdit: this.handleEditTrip.bind(this),
      onSave: this.handleSaveTrip.bind(this),
      onCancel: this.handleCancelEdit.bind(this),
    });
  }

  handleAddTrip(trip) {
    this.tripsModel.addTrip(trip);
  }

  handleDeleteTrip(id) {
    this.tripsModel.deleteTrip(id);
  }

  handleEditTrip(trip) {
    const allTrips = this.tripsModel.trips;
    const index = allTrips.findIndex((t) => t.id === trip.id);

    if (index === -1) return;

    const oldElement = this.listView.container.children[index];
    const newItem = new TripItemView(trip, {
      onDelete: this.handleDeleteTrip.bind(this),
      onEdit: this.handleEditTrip.bind(this),
      onSave: this.handleSaveTrip.bind(this),
      onCancel: this.handleCancelEdit.bind(this),
    });

    const newElement = newItem.createEditForm();

    this.listView.replaceTripElement(oldElement, newElement);
  }

  handleSaveTrip(updatedTrip) {
    this.tripsModel.updateTrip(updatedTrip);
  }

  handleCancelEdit() {
    this.render();
  }
}
