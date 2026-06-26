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
exports.default = MapScreen;
var react_native_1 = require("react-native");
var react_native_maps_1 = require("react-native-maps");
var Location = require("expo-location");
var react_1 = require("react");
var vector_icons_1 = require("@expo/vector-icons");
var colors_1 = require("../../../styles/colors");
var coords_1 = require("../../../constants/coords");
var socket_io_client_1 = require("socket.io-client");
var EmergencyAlert_1 = require("../../../components/EmergencyAlert");
var URL = process.env.EXPO_PUBLIC_BACKEND_URL;
var socket = (0, socket_io_client_1.io)(URL);
function MapScreen() {
    var _a = (0, react_1.useState)(null), location = _a[0], setLocation = _a[1];
    var _b = (0, react_1.useState)(null), errorMsg = _b[0], setErrorMsg = _b[1];
    var _c = (0, react_1.useState)([]), messages = _c[0], setMessages = _c[1];
    var _d = (0, react_1.useState)(""), input = _d[0], setInput = _d[1];
    // get location permissions and fetch current locatin
    (0, react_1.useEffect)(function () {
        function getCurrentLocation() {
            return __awaiter(this, void 0, void 0, function () {
                var status, location;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, Location.requestForegroundPermissionsAsync()];
                        case 1:
                            status = (_a.sent()).status;
                            if (status !== "granted") {
                                setErrorMsg("Permission to access location was denied");
                                return [2 /*return*/];
                            }
                            return [4 /*yield*/, Location.getCurrentPositionAsync({})];
                        case 2:
                            location = _a.sent();
                            setLocation(location);
                            return [2 /*return*/];
                    }
                });
            });
        }
        getCurrentLocation();
    }, []);
    var text = "Waiting...";
    if (errorMsg) {
        text = errorMsg;
    }
    else if (location) {
        text = JSON.stringify(location);
    }
    console.log(location);
    // Check if user is inside a danger zone
    (0, react_1.useEffect)(function () {
        if (location) {
            var points = (0, coords_1.default)(location);
            // weight 4 and above considered dangerous
            var dangerThreshold_1 = 4;
            var dangerZone = points.find(function (p) {
                var distLat = Math.abs(p.latitude - location.coords.latitude);
                var distLng = Math.abs(p.longitude - location.coords.longitude);
                return (distLat < 0.0005 && distLng < 0.0005 && p.weight >= dangerThreshold_1);
            });
            if (dangerZone) {
                react_native_1.Alert.alert("⚠️ Danger Zone", "You are currently in a danger zone. Stay safe!");
            }
        }
    }, [location]);
    // useEffect(() => {
    //   // listen for messages from server
    //   socket.on("messageResponse", (msg) => {
    //     setMessages((prev) => [...prev, msg]);
    //   });
    //   // cleanup
    //   return () => {
    //     socket.off("messageResponse");
    //   };
    // }, []);
    // const sendMessage = () => {
    //   if (input.trim() !== "") {
    //     socket.emit("message", input); // send to server
    //     setInput("");
    //   }
    // };
    return (<react_native_1.View style={styles.container}>
      <react_native_maps_1.default style={styles.map} initialRegion={{
            latitude: location ? location.coords.latitude : 20.2234975,
            longitude: location ? location.coords.longitude : 85.7373971,
            latitudeDelta: 0.0001,
            longitudeDelta: 0.0001,
        }} zoomControlEnabled showsUserLocation showsCompass={true} zoomEnabled mapPadding={{ top: 50, right: 5, bottom: 5, left: 5 }} showsMyLocationButton={true}>
        {/* Area vulnerability Heatmap */}
        {location && (<react_native_maps_1.Marker title="You" description={"Lat: ".concat(location.coords.latitude, ", Lng: ").concat(location.coords.longitude)} coordinate={{
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
            }}>
            <vector_icons_1.FontAwesome6 name="person" size={32} color={colors_1.default["blue-800"]}/>
          </react_native_maps_1.Marker>)}

        {/**todo: real lat, long**/}
        {location && (<react_native_maps_1.Heatmap points={(0, coords_1.default)(location)} radius={50} opacity={0.7} gradient={{
                colors: ["#00FF00", "#FFFF00", "#FFA500", "#FF0000", "#8B0000"],
                startPoints: [0.01, 0.25, 0.5, 0.75, 1],
                colorMapSize: 256,
            }}/>)}
      </react_native_maps_1.default>

      {/* Emergency Alert Button */}
      <EmergencyAlert_1.default position="bottom-right" size="large" showLabel={true}/>
    </react_native_1.View>);
}
var styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    map: __assign(__assign({}, react_native_1.StyleSheet.absoluteFillObject), { height: react_native_1.Dimensions.get("window").height }),
});
