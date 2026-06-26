"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var TouristSchema = new mongoose_1.Schema({
    private_key: { type: String },
    public_key: { type: String, required: true },
    name: { type: String, required: true, maxlength: 100 },
    email: { type: String, required: true, unique: true, maxlength: 150 },
    dob: { type: Date },
    gender: { type: String, maxlength: 10 },
    created_at: { type: Date, default: Date.now },
    trip_status: { type: String, maxlength: 50 },
    code: { type: Number, required: true },
    password: { type: String, required: true, maxlength: 255 },
    phn_no: { type: String, required: true },
    aadhar_no: { type: String, required: true, unique: true },
}, {
    timestamps: false,
});
var Tourist = mongoose_1.default.models.Tourist || mongoose_1.default.model('Tourist', TouristSchema);
exports.default = Tourist;
