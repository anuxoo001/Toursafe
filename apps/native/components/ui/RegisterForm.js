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
exports.default = RegisterForm;
var react_native_1 = require("react-native");
var react_hook_form_1 = require("react-hook-form");
var zod_1 = require("zod");
var zod_2 = require("@hookform/resolvers/zod");
var RText_1 = require("../RText");
var colors_1 = require("../../styles/colors");
var expo_router_1 = require("expo-router");
var datetimepicker_1 = require("@react-native-community/datetimepicker");
var react_1 = require("react");
var tourist_1 = require("../../api/tourist");
var storage_1 = require("../../utils/storage");
var networkDebug_1 = require("../../utils/networkDebug");
var schema = zod_1.z.object({
    name: zod_1.z.string().min(1, "Name is required"),
    email: zod_1.z.email("Invalid email address").trim(),
    phn_no: zod_1.z.string().min(10, "Phone number must be at least 10 digits"),
    dob: zod_1.z.date(),
    gender: zod_1.z.enum(["male", "female", "other"]),
    aadhar_no: zod_1.z
        .string()
        .min(12, "Aadhar number must be at least 12 digits")
        .max(12, "Aadhar number must be of 12 digits"),
    password: zod_1.z
        .string()
        .min(6, "Password must be at least 6 characters long")
        .trim(),
});
function RegisterForm() {
    var _this = this;
    var _a = (0, react_1.useState)(null), dob = _a[0], setDob = _a[1];
    var _b = (0, react_hook_form_1.useForm)({
        resolver: (0, zod_2.zodResolver)(schema),
    }), control = _b.control, handleSubmit = _b.handleSubmit, errors = _b.formState.errors;
    (0, react_1.useEffect)(function () {
        var checkLogin = function () { return __awaiter(_this, void 0, void 0, function () {
            var data;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, (0, storage_1.getData)()];
                    case 1:
                        data = _a.sent();
                        if (data) {
                            expo_router_1.router.replace("/dashboard");
                        }
                        return [2 /*return*/];
                }
            });
        }); };
        checkLogin();
    }, []);
    var onSubmit = function (data) { return __awaiter(_this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log("🔧 Environment URL:", process.env.EXPO_PUBLIC_BACKEND_URL);
                    console.log("📝 Form data submitted:", __assign(__assign({}, data), { password: "[REDACTED]" }));
                    return [4 /*yield*/, (0, tourist_1.registerTourists)(data)];
                case 1:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    }); };
    var handleNetworkTest = function () { return __awaiter(_this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log("🧪 Manual network test triggered");
                    (0, networkDebug_1.getNetworkInfo)();
                    return [4 /*yield*/, (0, networkDebug_1.testNetworkConnection)()];
                case 1:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    }); };
    return (<react_native_1.View style={styles.container}>
      {/* Name */}
      <react_hook_form_1.Controller control={control} name="name" render={function (_a) {
            var _b = _a.field, onChange = _b.onChange, onBlur = _b.onBlur, value = _b.value;
            return (<react_native_1.TextInput style={styles.input} onBlur={onBlur} onChangeText={onChange} value={value} placeholder="Enter your name" placeholderTextColor={colors_1.default["zinc-200"]}/>);
        }}/>
      {errors.name && <react_native_1.Text style={styles.error}>{errors.name.message}</react_native_1.Text>}

      {/* Email */}
      <react_hook_form_1.Controller control={control} name="email" render={function (_a) {
            var _b = _a.field, onChange = _b.onChange, onBlur = _b.onBlur, value = _b.value;
            return (<react_native_1.TextInput style={styles.input} onBlur={onBlur} onChangeText={onChange} value={value} placeholder="Enter your email" placeholderTextColor={colors_1.default["zinc-200"]} autoCapitalize="none" keyboardType="email-address"/>);
        }}/>
      {errors.email && <react_native_1.Text style={styles.error}>{errors.email.message}</react_native_1.Text>}

      {/* Phone Number */}
      <react_hook_form_1.Controller control={control} name="phn_no" render={function (_a) {
            var _b = _a.field, onChange = _b.onChange, onBlur = _b.onBlur, value = _b.value;
            return (<react_native_1.TextInput style={styles.input} onBlur={onBlur} value={value} onChangeText={onChange} placeholder="Enter your phone number" placeholderTextColor={colors_1.default["zinc-200"]} keyboardType="phone-pad"/>);
        }}/>
      {errors.phn_no && (<react_native_1.Text style={styles.error}>{errors.phn_no.message}</react_native_1.Text>)}

      {/* Date of Birth */}
      <react_hook_form_1.Controller control={control} name="dob" render={function (_a) {
            var _b = _a.field, onChange = _b.onChange, value = _b.value;
            var showDatepicker = function () {
                datetimepicker_1.DateTimePickerAndroid.open({
                    value: value || new Date(),
                    onChange: function (_, selectedDate) {
                        if (selectedDate) {
                            setDob(selectedDate);
                            onChange(selectedDate);
                        }
                    },
                    mode: "date",
                    is24Hour: true,
                    maximumDate: new Date(),
                });
            };
            return (<react_native_1.View style={{ width: "80%", marginBottom: 10 }}>
              <react_native_1.TouchableOpacity style={styles.input} onPress={showDatepicker}>
                <react_native_1.Text style={{ color: colors_1.default["zinc-200"], paddingTop: 10 }}>
                  {value ? value.toDateString() : "Select Date of Birth"}
                </react_native_1.Text>
              </react_native_1.TouchableOpacity>
            </react_native_1.View>);
        }}/>
      {errors.dob && <react_native_1.Text style={styles.error}>{errors.dob.message}</react_native_1.Text>}

      {/* Gender */}
      <react_hook_form_1.Controller control={control} name="gender" render={function (_a) {
            var _b = _a.field, onChange = _b.onChange, value = _b.value;
            return (<react_native_1.View style={{
                    flexDirection: "row",
                    marginBottom: 10,
                    width: "80%",
                    justifyContent: "space-between",
                }}>
            {["male", "female", "other"].map(function (option) { return (<react_native_1.TouchableOpacity key={option} style={{
                        backgroundColor: value === option ? colors_1.default["zinc-800"] : "transparent",
                        padding: 8,
                        borderRadius: 5,
                        borderWidth: 1,
                        borderColor: colors_1.default["zinc-200"],
                        flex: 1,
                        alignItems: "center",
                        marginHorizontal: 2,
                    }} onPress={function () { return onChange(option); }}>
                <react_native_1.Text style={{ color: colors_1.default["zinc-200"] }}>{option}</react_native_1.Text>
              </react_native_1.TouchableOpacity>); })}
          </react_native_1.View>);
        }}/>
      {errors.gender && (<react_native_1.Text style={styles.error}>{errors.gender.message}</react_native_1.Text>)}

      {/* Aadhar Number */}
      <react_hook_form_1.Controller control={control} name="aadhar_no" render={function (_a) {
            var _b = _a.field, onChange = _b.onChange, onBlur = _b.onBlur, value = _b.value;
            return (<react_native_1.TextInput style={styles.input} onBlur={onBlur} onChangeText={onChange} value={value} placeholder="Enter your Aadhar number" placeholderTextColor={colors_1.default["zinc-200"]} keyboardType="numeric"/>);
        }}/>
      {errors.aadhar_no && (<react_native_1.Text style={styles.error}>{errors.aadhar_no.message}</react_native_1.Text>)}

      {/* Password */}
      <react_hook_form_1.Controller control={control} name="password" render={function (_a) {
            var _b = _a.field, onChange = _b.onChange, onBlur = _b.onBlur, value = _b.value;
            return (<react_native_1.TextInput style={styles.input} onBlur={onBlur} onChangeText={onChange} value={value} placeholder="Enter your password" placeholderTextColor={colors_1.default["zinc-200"]} secureTextEntry/>);
        }}/>
      {errors.password && (<react_native_1.Text style={styles.error}>{errors.password.message}</react_native_1.Text>)}

      {/* Button */}
      <react_native_1.TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
        <RText_1.default style={styles.buttonText}>Register</RText_1.default>
      </react_native_1.TouchableOpacity>

      {/* Debug Network Button - Remove this in production */}
      <react_native_1.TouchableOpacity style={[styles.button, styles.debugButton]} onPress={handleNetworkTest}>
        <RText_1.default style={styles.buttonText}>🔍 Test Network Connection</RText_1.default>
      </react_native_1.TouchableOpacity>
    </react_native_1.View>);
}
var styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
    input: {
        width: "80%",
        height: 40,
        borderColor: colors_1.default["zinc-200"],
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: 10,
        paddingHorizontal: 10,
        color: colors_1.default["zinc-200"],
        backgroundColor: colors_1.default["zinc-900"], // subtle background
    },
    error: {
        color: "red",
        marginBottom: 10,
    },
    button: {
        backgroundColor: colors_1.default["zinc-800"],
        padding: 10,
        borderRadius: 5,
        width: "80%",
        alignItems: "center",
        marginTop: 10,
    },
    debugButton: {
        backgroundColor: colors_1.default["zinc-600"],
        marginTop: 5,
    },
    buttonText: {
        color: colors_1.default["zinc-200"],
        fontWeight: "bold",
    },
});
