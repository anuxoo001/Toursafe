"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.registerTourists = registerTourists;
exports.loginTourist = loginTourist;
var expo_router_1 = require("expo-router");
var storage_1 = require("../utils/storage");
var react_native_1 = require("react-native");
var URL = process.env.EXPO_PUBLIC_BACKEND_URL;
function registerTourists(data) {
    return __awaiter(this, void 0, void 0, function () {
        var formattedData, requestUrl, res, errorText, error, tourist, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log("🚀 Starting registration process...");
                    console.log("📍 Backend URL:", URL);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 7, , 8]);
                    formattedData = {
                        name: data.name,
                        phn_no: data.phn_no,
                        email: data.email,
                        dob: data.dob.toISOString(), // Convert Date to ISO string
                        gender: data.gender,
                        aadhar_no: data.aadhar_no,
                        password: data.password,
                    };
                    console.log("📤 Sending registration data:", __assign(__assign({}, formattedData), { password: "[REDACTED]" }));
                    requestUrl = "".concat(URL, "/api/tourist/register");
                    console.log("🌐 Making request to:", requestUrl);
                    return [4 /*yield*/, fetch(requestUrl, {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify(formattedData),
                        })];
                case 2:
                    res = _a.sent();
                    console.log("📥 Response status:", res.status);
                    console.log("📥 Response headers:", Object.fromEntries(res.headers.entries()));
                    if (!!res.ok) return [3 /*break*/, 4];
                    return [4 /*yield*/, res.text()];
                case 3:
                    errorText = _a.sent();
                    console.error("❌ Error response text:", errorText);
                    error = void 0;
                    try {
                        error = JSON.parse(errorText);
                    }
                    catch (_b) {
                        error = {
                            message: errorText || "HTTP ".concat(res.status, ": ").concat(res.statusText),
                        };
                    }
                    react_native_1.Alert.alert("Registration Failed", error.message || "Failed to register tourist");
                    throw new Error(error.message || "Failed to register tourist");
                case 4: return [4 /*yield*/, res.json()];
                case 5:
                    tourist = _a.sent();
                    console.log("✅ Registration successful:", tourist);
                    return [4 /*yield*/, (0, storage_1.storeData)(tourist.public_key)];
                case 6:
                    _a.sent();
                    react_native_1.Alert.alert("Success!", "Registration completed successfully");
                    expo_router_1.router.replace("/dashboard");
                    return [3 /*break*/, 8];
                case 7:
                    err_1 = _a.sent();
                    console.error("💥 Registration error:", err_1);
                    if (err_1 instanceof TypeError &&
                        err_1.message.includes("Network request failed")) {
                        react_native_1.Alert.alert("Network Error", "Unable to connect to server. Please check:\n• Internet connection\n• Server is running\n• Correct tunnel URL");
                    }
                    else if (err_1 instanceof Error) {
                        react_native_1.Alert.alert("Error", err_1.message);
                    }
                    else {
                        react_native_1.Alert.alert("Unknown Error", "Something went wrong during registration");
                    }
                    return [3 /*break*/, 8];
                case 8: return [2 /*return*/];
            }
        });
    });
}
function loginTourist(data) {
    return __awaiter(this, void 0, void 0, function () {
        var requestUrl, res, errorText, error, tourist, err_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log("🔐 Starting login process...");
                    console.log("📍 Backend URL:", URL);
                    console.log("📤 Login attempt for email:", data.email);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 7, , 8]);
                    requestUrl = "".concat(URL, "/api/tourist/login");
                    console.log("🌐 Making request to:", requestUrl);
                    return [4 /*yield*/, fetch(requestUrl, {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify({
                                email: data.email,
                                password: data.password,
                            }),
                        })];
                case 2:
                    res = _a.sent();
                    console.log("📥 Response status:", res.status);
                    console.log("📥 Response headers:", Object.fromEntries(res.headers.entries()));
                    if (!!res.ok) return [3 /*break*/, 4];
                    return [4 /*yield*/, res.text()];
                case 3:
                    errorText = _a.sent();
                    console.error("❌ Error response text:", errorText);
                    error = void 0;
                    try {
                        error = JSON.parse(errorText);
                    }
                    catch (_b) {
                        error = {
                            message: errorText || "HTTP ".concat(res.status, ": ").concat(res.statusText),
                        };
                    }
                    react_native_1.Alert.alert("Login Failed", error.message || "Failed to login");
                    throw new Error(error.message || "Failed to login tourist");
                case 4: return [4 /*yield*/, res.json()];
                case 5:
                    tourist = _a.sent();
                    console.log("✅ Login successful:", tourist);
                    return [4 /*yield*/, (0, storage_1.storeData)(tourist.public_key)];
                case 6:
                    _a.sent();
                    react_native_1.Alert.alert("Success!", "Login successful");
                    expo_router_1.router.replace("/dashboard");
                    return [3 /*break*/, 8];
                case 7:
                    err_2 = _a.sent();
                    console.error("💥 Login error:", err_2);
                    if (err_2 instanceof TypeError &&
                        err_2.message.includes("Network request failed")) {
                        react_native_1.Alert.alert("Network Error", "Unable to connect to server. Please check:\n• Internet connection\n• Server is running\n• Correct tunnel URL");
                    }
                    else if (err_2 instanceof Error) {
                        react_native_1.Alert.alert("Error", err_2.message);
                    }
                    else {
                        react_native_1.Alert.alert("Unknown Error", "Something went wrong during login");
                    }
                    return [3 /*break*/, 8];
                case 8: return [2 /*return*/];
            }
        });
    });
}
