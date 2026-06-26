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
exports.EmergencyProvider = exports.useEmergency = void 0;
var react_1 = require("react");
var react_native_1 = require("react-native");
var Location = require("expo-location");
var EmergencyContext = (0, react_1.createContext)(undefined);
var useEmergency = function () {
    var context = (0, react_1.useContext)(EmergencyContext);
    if (!context) {
        throw new Error("useEmergency must be used within an EmergencyProvider");
    }
    return context;
};
exports.useEmergency = useEmergency;
var EmergencyProvider = function (_a) {
    var children = _a.children;
    var _b = (0, react_1.useState)({
        isEmergencyActive: false,
        emergencyLocation: null,
        emergencyTimestamp: null,
        emergencyId: null,
    }), emergencyState = _b[0], setEmergencyState = _b[1];
    var triggerEmergency = (0, react_1.useCallback)(function () { return __awaiter(void 0, void 0, void 0, function () {
        var location_1, status_1, error_1, emergencyId, timestamp, error_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 8, , 9]);
                    location_1 = null;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 5, , 6]);
                    return [4 /*yield*/, Location.requestForegroundPermissionsAsync()];
                case 2:
                    status_1 = (_a.sent()).status;
                    if (!(status_1 === "granted")) return [3 /*break*/, 4];
                    return [4 /*yield*/, Location.getCurrentPositionAsync({})];
                case 3:
                    location_1 = _a.sent();
                    _a.label = 4;
                case 4: return [3 /*break*/, 6];
                case 5:
                    error_1 = _a.sent();
                    console.warn("Could not get location for emergency:", error_1);
                    return [3 /*break*/, 6];
                case 6:
                    emergencyId = "emergency_".concat(Date.now());
                    timestamp = new Date();
                    setEmergencyState({
                        isEmergencyActive: true,
                        emergencyLocation: location_1,
                        emergencyTimestamp: timestamp,
                        emergencyId: emergencyId,
                    });
                    // Here you would typically send the emergency alert to:
                    // - Emergency contacts
                    // - Local authorities
                    // - Your backend server
                    console.log("🚨 EMERGENCY TRIGGERED:", {
                        id: emergencyId,
                        timestamp: timestamp.toISOString(),
                        location: location_1
                            ? {
                                lat: location_1.coords.latitude,
                                lng: location_1.coords.longitude,
                            }
                            : "Location unavailable",
                    });
                    // Simulate sending to backend/contacts
                    return [4 /*yield*/, sendEmergencyAlert(emergencyId, location_1, timestamp)];
                case 7:
                    // Simulate sending to backend/contacts
                    _a.sent();
                    return [3 /*break*/, 9];
                case 8:
                    error_2 = _a.sent();
                    console.error("Error triggering emergency:", error_2);
                    react_native_1.Alert.alert("Error", "Failed to send emergency alert. Please try again.");
                    return [3 /*break*/, 9];
                case 9: return [2 /*return*/];
            }
        });
    }); }, []);
    var cancelEmergency = (0, react_1.useCallback)(function () {
        if (emergencyState.emergencyId) {
            // Cancel the emergency alert
            console.log("❌ EMERGENCY CANCELLED:", emergencyState.emergencyId);
            // Here you would cancel the alert on backend/notify contacts
        }
        setEmergencyState({
            isEmergencyActive: false,
            emergencyLocation: null,
            emergencyTimestamp: null,
            emergencyId: null,
        });
    }, [emergencyState.emergencyId]);
    var contextValue = {
        emergencyState: emergencyState,
        triggerEmergency: triggerEmergency,
        cancelEmergency: cancelEmergency,
        isEmergencyActive: emergencyState.isEmergencyActive,
    };
    return (<EmergencyContext.Provider value={contextValue}>
      {children}
    </EmergencyContext.Provider>);
};
exports.EmergencyProvider = EmergencyProvider;
// Simulate sending emergency alert to backend/contacts
function sendEmergencyAlert(emergencyId, location, timestamp) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            // This would be your actual API call
            return [2 /*return*/, new Promise(function (resolve) {
                    setTimeout(function () {
                        console.log("✅ Emergency alert sent successfully");
                        resolve();
                    }, 1000);
                })];
        });
    });
}
