"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var LocationSchema = new mongoose_1.Schema({
    tourist: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Tourist' },
    timestamps: { type: Date, default: Date.now },
    latitude: { type: Number },
    longitude: { type: Number },
    alert: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'Alert' }],
    e_fir: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'EFIR' }],
    trip: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'Trip' }],
});
var Location = mongoose_1.default.models.Location || mongoose_1.default.model('Location', LocationSchema);
exports.default = Location;
