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
exports.default = AddTouristPage;
var react_1 = require("react");
var Tnavabar_1 = require("@/components/department/Tnavabar");
var button_1 = require("@/components/ui/button");
var navigation_1 = require("next/navigation");
function AddTouristPage() {
    var _this = this;
    var _a = (0, react_1.useState)({
        name: "",
        phn_no: "",
        email: "",
        dob: "",
        gender: "",
        public_key: ""
    }), form = _a[0], setForm = _a[1];
    var router = (0, navigation_1.useRouter)();
    var handleChange = function (e) {
        var _a;
        setForm(__assign(__assign({}, form), (_a = {}, _a[e.target.name] = e.target.value, _a)));
    };
    var handleSubmit = function (e) { return __awaiter(_this, void 0, void 0, function () {
        var res;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    e.preventDefault();
                    return [4 /*yield*/, fetch("/api/add-tourist", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(form)
                        })];
                case 1:
                    res = _a.sent();
                    if (res.ok) {
                        setForm({ name: "", phn_no: "", email: "", dob: "", gender: "", public_key: "" });
                        router.push("/department/dashboard");
                    }
                    return [2 /*return*/];
            }
        });
    }); };
    return (<div className="min-h-screen bg-white flex flex-col items-center">
      {/* Navbar */}
      <Tnavabar_1.default />

      {/* Page Header */}
      <h1 className="text-3xl font-bold text-orange-700 mt-10 mb-6">Add Tourist</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg w-[400px] flex flex-col gap-4 border border-amber-700">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="p-2 rounded border border-amber-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200" required/>
        <input name="phn_no" value={form.phn_no} onChange={handleChange} placeholder="Phone Number" className="p-2 rounded border border-amber-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200" required/>
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="p-2 rounded border border-amber-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200" required/>
        <input name="dob" value={form.dob} onChange={handleChange} placeholder="Date of Birth" type="date" className="p-2 rounded border border-amber-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"/>
        <input name="gender" value={form.gender} onChange={handleChange} placeholder="Gender" className="p-2 rounded border border-amber-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"/>
        <input name="public_key" value={form.public_key} onChange={handleChange} placeholder="Public Key" className="p-2 rounded border border-amber-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"/>

        <button_1.Button type="submit" className="bg-orange-700 text-white rounded-full font-bold hover:bg-orange-800 hover:shadow-lg transition-all">
          Add Tourist
        </button_1.Button>
      </form>
    </div>);
}
