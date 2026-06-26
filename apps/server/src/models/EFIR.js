"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var EFIRSchema = new mongoose_1.Schema({
    tourist: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Tourist' },
    filed_at: { type: Date, default: Date.now },
    police_dept: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Police' },
    description: { type: String },
    location: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Location' },
});
var EFIR = mongoose_1.default.models.EFIR || mongoose_1.default.model('EFIR', EFIRSchema);
exports.default = EFIR;
