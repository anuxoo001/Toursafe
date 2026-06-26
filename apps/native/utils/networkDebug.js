"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.testNetworkConnection = testNetworkConnection;
exports.getNetworkInfo = getNetworkInfo;
var react_native_1 = require("react-native");
function testNetworkConnection() {
    return __awaiter(this, void 0, void 0, function () {
        var URL, response, text, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    URL = process.env.EXPO_PUBLIC_BACKEND_URL;
                    console.log("🔍 Testing network connection...");
                    console.log("📍 Backend URL:", URL);
                    if (!URL) {
                        react_native_1.Alert.alert("Configuration Error", "EXPO_PUBLIC_BACKEND_URL is not set in environment variables");
                        return [2 /*return*/, false];
                    }
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 6, , 7]);
                    console.log("🌐 Testing connection to:", "".concat(URL, "/"));
                    return [4 /*yield*/, fetch("".concat(URL, "/"), {
                            method: "GET",
                            headers: {
                                "Content-Type": "application/json",
                            },
                        })];
                case 2:
                    response = _a.sent();
                    console.log("📥 Test response status:", response.status);
                    console.log("📥 Test response headers:", Object.fromEntries(response.headers.entries()));
                    if (!response.ok) return [3 /*break*/, 4];
                    return [4 /*yield*/, response.text()];
                case 3:
                    text = _a.sent();
                    console.log("✅ Server is reachable! Response:", text);
                    react_native_1.Alert.alert("Connection Test", "\u2705 Server is reachable!\nResponse: ".concat(text));
                    return [2 /*return*/, true];
                case 4:
                    console.log("⚠️ Server responded with status:", response.status);
                    react_native_1.Alert.alert("Connection Test", "\u26A0\uFE0F Server responded with status: ".concat(response.status));
                    return [2 /*return*/, false];
                case 5: return [3 /*break*/, 7];
                case 6:
                    error_1 = _a.sent();
                    console.error("💥 Network test failed:", error_1);
                    if (error_1 instanceof TypeError &&
                        error_1.message.includes("Network request failed")) {
                        react_native_1.Alert.alert("Network Test Failed", "\u274C Cannot reach server at: ".concat(URL, "\n\nPossible issues:\n\u2022 Server is not running\n\u2022 Wrong tunnel URL\n\u2022 Network connectivity\n\u2022 Firewall blocking connection"));
                    }
                    else {
                        react_native_1.Alert.alert("Network Test Failed", "\u274C Error: ".concat(error_1));
                    }
                    return [2 /*return*/, false];
                case 7: return [2 /*return*/];
            }
        });
    });
}
function getNetworkInfo() {
    var URL = process.env.EXPO_PUBLIC_BACKEND_URL;
    console.log("📋 Network Configuration:");
    console.log("  EXPO_PUBLIC_BACKEND_URL:", URL);
    console.log("  Expected format: http://YOUR_LOCAL_IP:8000 or https://your-ngrok-url.ngrok.io");
    console.log("  Current format valid:", (URL === null || URL === void 0 ? void 0 : URL.includes("http")) ? "✅" : "❌");
    console.log("  Uses localhost:", (URL === null || URL === void 0 ? void 0 : URL.includes("localhost")) ? "❌ (Won't work on Android)" : "✅");
    return {
        url: URL,
        isValid: Boolean(URL && URL.includes("http") && !URL.includes("localhost")),
    };
}
