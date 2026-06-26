"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handler;
var trips = [];
function handler(req, res) {
    if (req.method === "GET") {
        res.status(200).json(trips);
    }
    else if (req.method === "POST") {
        var tourist = req.body;
        trips.push(tourist);
        res.status(201).json({ message: "Tourist added", tourist: tourist });
    }
    else {
        res.status(405).json({ message: "Method not allowed" });
    }
}
