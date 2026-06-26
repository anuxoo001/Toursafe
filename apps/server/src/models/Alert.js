"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var AlertSchema = new mongoose_1.Schema({
    tourist: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Tourist' },
    location: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Location' },
    alert_type: { type: String, maxlength: 50 },
    status: { type: String, maxlength: 50 },
    created_at: { type: Date, default: Date.now },
    notified_police: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Police' },
    notified_econtact: { type: mongoose_1.Schema.Types.ObjectId, ref: 'EContact' },
    dept_id: { type: Number },
});
var Alert = mongoose_1.default.models.Alert || mongoose_1.default.model('Alert', AlertSchema);
exports.default = Alert;
