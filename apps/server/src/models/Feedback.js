"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var FeedbackSchema = new mongoose_1.Schema({
    tourist: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Tourist' },
    rating: { type: Number },
    comments: { type: String },
    suggestion: { type: String },
    created_at: { type: Date, default: Date.now },
});
var Feedback = mongoose_1.default.models.Feedback || mongoose_1.default.model('Feedback', FeedbackSchema);
exports.default = Feedback;
