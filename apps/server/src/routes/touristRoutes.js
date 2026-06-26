"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var touristController_1 = require("../controllers/touristController");
var touristRouter = (0, express_1.Router)();
touristRouter.get('/', touristController_1.getTourists);
touristRouter.post("/register", touristController_1.createTourist);
touristRouter.post("/login", touristController_1.loginTourist);
exports.default = touristRouter;
