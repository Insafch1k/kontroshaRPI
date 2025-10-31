import { mockTrips } from "../mock/mock.js";

export default class TripsModel {
  #trips = [...mockTrips];
  #observers = [];

  get trips() {
    return this.#trips;
  }

  addObserver(observer) {
    this.#observers.push(observer);
  }

  #notify() {
    this.#observers.forEach((cb) => cb());
  }

  addTrip(trip) {
    this.#trips.push({ id: Date.now(), ...trip });
    this.#notify();
  }

  deleteTrip(id) {
    this.#trips = this.#trips.filter((t) => t.id !== id);
    this.#notify();
  }

  updateTrip(updatedTrip) {
    this.#trips = this.#trips.map((t) => (t.id === updatedTrip.id ? updatedTrip : t));
    this.#notify();
  }

  filterTrips(date = "", showCompleted = false) {
    return this.#trips.filter((trip) => {
      const dateMatch = !date || trip.date === date;
      const completedMatch = !showCompleted || trip.status === "Completed";
      return dateMatch && completedMatch;
    });
  }
}
