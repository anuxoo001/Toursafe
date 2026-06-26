"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var expo_1 = require("expo");
var app_1 = require("./app");
// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
(0, expo_1.registerRootComponent)(app_1.default);
