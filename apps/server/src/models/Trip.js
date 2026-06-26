"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var TripSchema = new mongoose_1.Schema({
    tourist: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Tourist' },
    dept: { type: mongoose_1.Schema.Types.ObjectId, ref: 'TouristDepartment' },
    start_date: { type: Date, required: true },
    end_date: { type: Date },
    qr_code: { type: String },
    status: { type: String, maxlength: 50 },
    location: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Location' },
});
var Trip = mongoose_1.default.models.Trip || mongoose_1.default.model('Trip', TripSchema);
exports.default = Trip;
