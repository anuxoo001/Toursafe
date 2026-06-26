"use client";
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
exports.default = Register;
var react_1 = require("react");
var Navbar_1 = require("@/components/Navbar");
var navigation_1 = require("next/navigation");
function Register() {
    var _this = this;
    var _a = (0, react_1.useState)("tourist"), activeTab = _a[0], setActiveTab = _a[1];
    var _b = (0, react_1.useState)({
        name: "",
        region: "",
        phn_no: "",
        password: "",
        tourist_id: "",
    }), formData = _b[0], setFormData = _b[1];
    var _c = (0, react_1.useState)({
        policeId: "",
        password: "",
    }), policeFormData = _c[0], setPoliceFormData = _c[1];
    var router = (0, navigation_1.useRouter)();
    var handleChange = function (e) {
        var _a;
        setFormData(__assign(__assign({}, formData), (_a = {}, _a[e.target.name] = e.target.value, _a)));
    };
    var handlePoliceChange = function (e) {
        var _a;
        setPoliceFormData(__assign(__assign({}, policeFormData), (_a = {}, _a[e.target.name] = e.target.value, _a)));
    };
    var onSubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
        var res, error, department, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    e.preventDefault();
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 6, , 7]);
                    return [4 /*yield*/, fetch("/api/tourist/register", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(formData),
                        })];
                case 2:
                    res = _a.sent();
                    if (!!res.ok) return [3 /*break*/, 4];
                    return [4 /*yield*/, res.json()];
                case 3:
                    error = _a.sent();
                    throw new Error(error.message || "Failed to register");
                case 4: return [4 /*yield*/, res.json()];
                case 5:
                    department = _a.sent();
                    console.log("Department registered:", department);
                    router.push("/department/dashboard");
                    return [3 /*break*/, 7];
                case 6:
                    err_1 = _a.sent();
                    console.error("Error:", err_1);
                    return [3 /*break*/, 7];
                case 7: return [2 /*return*/];
            }
        });
    }); };
    return (<div className="min-h-screen text-white flex flex-col">
      <Navbar_1.default />

      <div className="flex flex-col items-center justify-center flex-1 py-10">
        <h1 className="text-4xl font-bold mb-8">Register to Portal.</h1>

        {/* Tabs */}
        <div className="flex space-x-4 mb-8">
          <button onClick={function () { return setActiveTab("tourist"); }} className={"px-6 py-2 rounded ".concat(activeTab === "tourist" ? "bg-white text-black" : "bg-white-700")}>
            Tourist Department
          </button>
          <button onClick={function () { return setActiveTab("police"); }} className={"px-6 py-2 rounded ".concat(activeTab === "police" ? "bg-white text-black" : "bg-white-700")}>
            Police Department
          </button>
        </div>

        {/* Form Container */}
        <div className="p-8 rounded shadow-md w-full max-w-md">
          {activeTab === "tourist" ? (<form className="flex flex-col space-y-4" onSubmit={onSubmit}>
              <label className="flex flex-col">
                Name
                <input type="text" name="name" required value={formData.name} onChange={handleChange} className="p-2 rounded text-white border border-white opacity-50"/>
              </label>

              <label className="flex flex-col">
                Region
                <input type="text" name="region" required value={formData.region} onChange={handleChange} className="p-2 rounded text-white border border-white opacity-50"/>
              </label>

              <label className="flex flex-col">
                Phone No
                <input type="tel" name="phn_no" required value={formData.phn_no} onChange={handleChange} className="p-2 rounded text-white border border-white opacity-50"/>
              </label>

              <label className="flex flex-col">
                Tourist ID
                <input type="text" name="tourist_id" value={formData.tourist_id} onChange={handleChange} className="p-2 rounded text-white border border-white opacity-50"/>
              </label>

              <label className="flex flex-col">
                Password
                <input type="password" name="password" required value={formData.password} onChange={handleChange} className="p-2 rounded text-white border border-white opacity-50"/>
              </label>

              <button type="submit" className="bg-white text-black px-6 py-2 rounded mt-4">
                Register as Tourist
              </button>
            </form>) : (<form className="flex flex-col space-y-4">
              <label className="flex flex-col">
                Police ID
                <input type="text" name="policeId" required value={policeFormData.policeId} onChange={handlePoliceChange} className="p-2 rounded text-black border border-white opacity-25"/>
              </label>

              <label className="flex flex-col">
                Password
                <input type="password" name="password" required value={policeFormData.password} onChange={handlePoliceChange} className="p-2 rounded text-black border border-white opacity-25"/>
              </label>

              <button type="submit" className="bg-white text-black px-6 py-2 rounded mt-4">
                Register as Police
              </button>
            </form>)}
        </div>
      </div>
    </div>);
}
