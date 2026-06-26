"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = RootScreenLayout;
var expo_router_1 = require("expo-router");
var colors_1 = require("../styles/colors");
var EmergencyContext_1 = require("../contexts/EmergencyContext");
function RootScreenLayout() {
    return (<EmergencyContext_1.EmergencyProvider>
      <expo_router_1.Stack screenOptions={{
            contentStyle: { backgroundColor: colors_1.default["zinc-950"] },
            headerShown: false,
            animation: "slide_from_right",
        }}/>
    </EmergencyContext_1.EmergencyProvider>);
}
