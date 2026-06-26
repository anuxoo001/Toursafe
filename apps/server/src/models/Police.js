"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var PoliceSchema = new mongoose_1.Schema({
    name: { type: String, maxlength: 100 },
    area: { type: String, maxlength: 100 },
    tourist: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Tourist' },
    phn_no: { type: String, maxlength: 15 },
    region: { type: String, maxlength: 100 },
    password: { type: String, maxlength: 255 },
    alert: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'Alert' }],
    e_fir: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'EFIR' }],
});
var Police = mongoose_1.default.models.Police || mongoose_1.default.model('Police', PoliceSchema);
exports.default = Police;
