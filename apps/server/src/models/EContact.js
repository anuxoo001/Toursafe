"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var EContactSchema = new mongoose_1.Schema({
    name: { type: String, required: true, maxlength: 100 },
    email: { type: String, maxlength: 150 },
    phn_no: { type: String, maxlength: 15 },
    gender: { type: String, maxlength: 10 },
    relation: { type: String, maxlength: 50 },
    tourist: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Tourist' },
    location: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Location' },
    alert: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'Alert' }],
});
var EContact = mongoose_1.default.models.EContact || mongoose_1.default.model('EContact', EContactSchema);
exports.default = EContact;
