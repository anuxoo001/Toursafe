"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = DashboardLayout;
var expo_router_1 = require("expo-router");
var react_1 = require("react");
var colors_1 = require("../../styles/colors");
function DashboardLayout() {
    return (<expo_router_1.Stack screenOptions={{
            contentStyle: {
                backgroundColor: colors_1.default["zinc-950"]
            },
            headerShown: false,
        }}/>);
}
