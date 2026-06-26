"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var TouristDepartmentSchema = new mongoose_1.Schema({
    name: { type: String, maxlength: 100 },
    region: { type: String, maxlength: 100 },
    phn_no: { type: String, maxlength: 15 },
    password: { type: String, maxlength: 255 },
    tourist: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Tourist' },
});
TouristDepartmentSchema.index({ name: 1, region: 1 }, { unique: true });
var TouristDepartment = mongoose_1.default.models.TouristDepartment || mongoose_1.default.model('TouristDepartment', TouristDepartmentSchema);
exports.default = TouristDepartment;
