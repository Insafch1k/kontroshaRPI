export default class TripItemView {
  constructor(trip, { onDelete, onEdit, onSave, onCancel }) {
    this.trip = trip;
    this.onDelete = onDelete;
    this.onEdit = onEdit;
    this.onSave = onSave;
    this.onCancel = onCancel;
    this.isEditing = false;
  }

  createTripElement() {
    const li = document.createElement("li");
    li.classList.add("trip-item");
    li.innerHTML = `
      <div class="trip-row">
        <div class="trip-main">
          <span class="trip-destination">${this.trip.destination}</span>
          <span class="trip-date">${this.trip.date}</span>
          <span class="trip-status ${this.trip.status === "Completed" ? "status-completed" : "status-planned"}">
            ${this.trip.status === "Completed" ? "Выполнено" : "Запланировано"}
          </span>
        </div>
        <div class="trip-notes">${this.trip.notes || "—"}</div>
      </div>
      <div class="trip-actions">
        <button class="edit-btn">Изменить</button>
        <button class="delete-btn danger">Удалить</button>
      </div>
    `;

    li.querySelector(".delete-btn").addEventListener("click", () => this.onDelete(this.trip.id));
    li.querySelector(".edit-btn").addEventListener("click", () => this.startEdit(li));

    return li;
  }

  createEditForm() {
    const li = document.createElement("li");
    li.classList.add("trip-item", "editing");
    li.innerHTML = `
      <form class="edit-form">
        <div class="row">
          <label>Пункт назначения:</label>
          <input type="text" name="destination" value="${this.trip.destination}" required />
        </div>
        <div class="row">
          <label>Дата:</label>
          <input type="date" name="date" value="${this.trip.date}" required />
        </div>
        <div class="row">
          <label>Заметки:</label>
          <textarea name="notes" rows="2">${this.trip.notes || ""}</textarea>
        </div>
        <div class="row">
          <label>Статус:</label>
          <select name="status">
            <option value="Planned" ${this.trip.status === "Planned" ? "selected" : ""}>Запланировано</option>
            <option value="Completed" ${this.trip.status === "Completed" ? "selected" : ""}>Выполнено</option>
          </select>
        </div>
        <div class="trip-actions">
          <button type="submit">Сохранить</button>
          <button type="button" class="cancel-btn secondary">Отмена</button>
        </div>
      </form>
    `;

    const form = li.querySelector("form");
    const cancelBtn = li.querySelector(".cancel-btn");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const updatedTrip = {
        ...this.trip,
        destination: form.destination.value.trim(),
        date: form.date.value,
        notes: form.notes.value.trim(),
        status: form.status.value,
      };
      this.onSave(updatedTrip);
    });

    cancelBtn.addEventListener("click", () => this.onCancel());

    return li;
  }

  startEdit(container) {
    this.isEditing = true;
    this.onEdit(this.trip);
  }

  getElement() {
    return this.createTripElement();
  }
}
