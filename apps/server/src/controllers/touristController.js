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
exports.getTourists = getTourists;
exports.createTourist = createTourist;
exports.loginTourist = loginTourist;
exports.getTouristCode = getTouristCode;
var Tourist_1 = require("../models/Tourist");
var encrypt_decrypt_1 = require("../auth/encrypt-decrypt");
function getTourists(req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var tourists, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, Tourist_1.default.find().lean()];
                case 1:
                    tourists = _a.sent();
                    res.status(200).json(tourists);
                    return [3 /*break*/, 3];
                case 2:
                    error_1 = _a.sent();
                    res.status(500).json({ message: 'Error fetching tourists', error: error_1 });
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
function createTourist(req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, name_1, phn_no, email, dob, gender, aadhar_no, password, public_key, hashedPassword, code, dobDate, onlyDate, newTourist, error_2;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 4, , 5]);
                    _a = req.body, name_1 = _a.name, phn_no = _a.phn_no, email = _a.email, dob = _a.dob, gender = _a.gender, aadhar_no = _a.aadhar_no, password = _a.password;
                    return [4 /*yield*/, (0, encrypt_decrypt_1.generatedPublicKey)(req.body)];
                case 1:
                    public_key = _b.sent();
                    return [4 /*yield*/, (0, encrypt_decrypt_1.encrypt)(password)];
                case 2:
                    hashedPassword = _b.sent();
                    code = Math.floor(100000 + Math.random() * 900000);
                    dobDate = new Date(dob);
                    onlyDate = new Date(dobDate.toISOString().split('T')[0]);
                    newTourist = new Tourist_1.default({
                        public_key: public_key,
                        code: code,
                        name: name_1,
                        phn_no: phn_no,
                        email: email,
                        dob: onlyDate,
                        gender: gender,
                        aadhar_no: aadhar_no,
                        password: hashedPassword,
                    });
                    return [4 /*yield*/, newTourist.save()];
                case 3:
                    _b.sent();
                    res.status(201).json({
                        message: 'Tourist created successfully',
                        status: 201,
                        public_key: public_key,
                    });
                    return [3 /*break*/, 5];
                case 4:
                    error_2 = _b.sent();
                    res.status(500).json({ message: 'Tourist Not Created', error: error_2 });
                    return [3 /*break*/, 5];
                case 5: return [2 /*return*/];
            }
        });
    });
}
function loginTourist(req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, email, password, tourist, isPasswordValid, error_3;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 3, , 4]);
                    _a = req.body, email = _a.email, password = _a.password;
                    if (!email || !password) {
                        return [2 /*return*/, res.status(400).json({ message: 'Email and password are required' })];
                    }
                    return [4 /*yield*/, Tourist_1.default.findOne({ email: email }).lean()];
                case 1:
                    tourist = _b.sent();
                    if (!tourist) {
                        return [2 /*return*/, res.status(401).json({ message: 'Invalid credentials' })];
                    }
                    return [4 /*yield*/, (0, encrypt_decrypt_1.decrypt)(password, tourist.password)];
                case 2:
                    isPasswordValid = _b.sent();
                    if (!isPasswordValid) {
                        return [2 /*return*/, res.status(401).json({ message: 'Invalid credentials' })];
                    }
                    res.status(200).json({ message: 'Login successful', public_key: tourist.public_key });
                    return [3 /*break*/, 4];
                case 3:
                    error_3 = _b.sent();
                    res.status(500).json({ message: 'Error during login', error: error_3 });
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
}
function getTouristCode(req, res) {
    return __awaiter(this, void 0, void 0, function () {
        var rawPublicKey, public_key, tourist, error_4;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    rawPublicKey = req.params.public_key;
                    public_key = Array.isArray(rawPublicKey) ? rawPublicKey[0] : rawPublicKey;
                    if (!public_key) {
                        return [2 /*return*/, res.status(400).json({ message: 'public_key is required' })];
                    }
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, Tourist_1.default.findOne({ public_key: public_key }).select('code').lean()];
                case 2:
                    tourist = _a.sent();
                    if (!tourist) {
                        return [2 /*return*/, res.status(404).json({ message: 'Tourist not found' })];
                    }
                    res.status(200).json({ code: tourist.code });
                    return [3 /*break*/, 4];
                case 3:
                    error_4 = _a.sent();
                    res.status(500).json({ message: 'Error fetching tourist code', error: error_4 });
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
}
