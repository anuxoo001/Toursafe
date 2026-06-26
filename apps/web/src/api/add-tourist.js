"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handler;
var path_1 = require("path");
var fs_1 = require("fs");
function handler(req, res) {
    var filePath = path_1.default.join(process.cwd(), "public", "tourist.json");
    var data = fs_1.default.readFileSync(filePath, "utf-8");
    var tourists = JSON.parse(data);
    res.status(200).json(tourists);
}
