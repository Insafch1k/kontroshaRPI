import TripsModel from "./model/trips-model.js";
import TripsPresenter from "./presenter/trips-presenter.js";

const tripsModel = new TripsModel();
const presenter = new TripsPresenter(tripsModel);

presenter.init();
