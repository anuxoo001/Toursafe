"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = EmergencyAlert;
var react_1 = require("react");
var react_native_1 = require("react-native");
var vector_icons_1 = require("@expo/vector-icons");
var RText_1 = require("./RText");
var colors_1 = require("../styles/colors");
var EmergencyContext_1 = require("../contexts/EmergencyContext");
var _a = react_native_1.Dimensions.get("window"), width = _a.width, height = _a.height;
function EmergencyAlert(_a) {
    var _b = _a.position, position = _b === void 0 ? "bottom-right" : _b, style = _a.style, _c = _a.size, size = _c === void 0 ? "medium" : _c, _d = _a.showLabel, showLabel = _d === void 0 ? true : _d;
    var _e = (0, EmergencyContext_1.useEmergency)(), isEmergencyActive = _e.isEmergencyActive, triggerEmergency = _e.triggerEmergency, cancelEmergency = _e.cancelEmergency;
    var pulseAnimation = (0, react_1.useRef)(new react_native_1.Animated.Value(1)).current;
    var scaleAnimation = (0, react_1.useRef)(new react_native_1.Animated.Value(1)).current;
    // Pulse animation when emergency is active
    (0, react_1.useEffect)(function () {
        if (isEmergencyActive) {
            var pulse_1 = react_native_1.Animated.loop(react_native_1.Animated.sequence([
                react_native_1.Animated.timing(pulseAnimation, {
                    toValue: 1.3,
                    duration: 800,
                    useNativeDriver: true,
                }),
                react_native_1.Animated.timing(pulseAnimation, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ]));
            pulse_1.start();
            return function () { return pulse_1.stop(); };
        }
        else {
            pulseAnimation.setValue(1);
        }
    }, [isEmergencyActive, pulseAnimation]);
    var handlePress = function () {
        // Scale animation on press
        react_native_1.Animated.sequence([
            react_native_1.Animated.timing(scaleAnimation, {
                toValue: 0.95,
                duration: 100,
                useNativeDriver: true,
            }),
            react_native_1.Animated.timing(scaleAnimation, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
            }),
        ]).start();
        if (isEmergencyActive) {
            // Cancel emergency
            react_native_1.Alert.alert("Cancel Emergency Alert", "Are you sure you want to cancel the emergency alert?", [
                { text: "No", style: "cancel" },
                {
                    text: "Yes, Cancel",
                    style: "destructive",
                    onPress: cancelEmergency,
                },
            ]);
        }
        else {
            // Trigger emergency
            react_native_1.Alert.alert("🚨 Emergency Alert", "This will immediately send your location to emergency contacts and authorities. Continue?", [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Send Alert",
                    style: "destructive",
                    onPress: function () {
                        triggerEmergency();
                        react_native_1.Alert.alert("Emergency Alert Sent!", "Your location and emergency alert have been sent to your contacts and local authorities. Help is on the way.", [{ text: "OK" }]);
                    },
                },
            ]);
        }
    };
    var getButtonSize = function () {
        switch (size) {
            case "small":
                return { width: 50, height: 50 };
            case "medium":
                return { width: 70, height: 70 };
            case "large":
                return { width: 90, height: 90 };
            default:
                return { width: 70, height: 70 };
        }
    };
    var getIconSize = function () {
        switch (size) {
            case "small":
                return 20;
            case "medium":
                return 28;
            case "large":
                return 36;
            default:
                return 28;
        }
    };
    var getPositionStyle = function () {
        var buttonSize = getButtonSize();
        var margin = 20;
        switch (position) {
            case "bottom-right":
                return {
                    position: "absolute",
                    bottom: margin,
                    right: margin,
                };
            case "bottom-center":
                return {
                    position: "absolute",
                    bottom: margin,
                    left: (width - buttonSize.width) / 2,
                };
            case "top-right":
                return {
                    position: "absolute",
                    top: 60,
                    right: margin,
                };
            case "custom":
                return {};
        }
    };
    var buttonSize = getButtonSize();
    var iconSize = getIconSize();
    var positionStyle = getPositionStyle();
    return (<react_native_1.View style={[positionStyle, style]}>
      {/* Emergency Status Overlay */}
      {isEmergencyActive && (<react_native_1.View style={styles.emergencyStatusOverlay}>
          <react_native_1.View style={styles.blurView}>
            <react_native_1.View style={styles.statusContainer}>
              <vector_icons_1.FontAwesome6 name="shield-heart" size={16} color={colors_1.default["red-400"]}/>
              <RText_1.default style={styles.statusText}>Emergency Active</RText_1.default>
            </react_native_1.View>
          </react_native_1.View>
        </react_native_1.View>)}

      {/* Main Emergency Button */}
      <react_native_1.Animated.View style={[
            {
                transform: [{ scale: scaleAnimation }, { scale: pulseAnimation }],
            },
        ]}>
        <react_native_1.TouchableOpacity style={[
            styles.emergencyButton,
            buttonSize,
            isEmergencyActive ? styles.emergencyButtonActive : {},
        ]} onPress={handlePress} activeOpacity={0.8}>
          <vector_icons_1.FontAwesome6 name={isEmergencyActive ? "shield-heart" : "triangle-exclamation"} size={iconSize} color="white"/>

          {/* Emergency Ring Animation */}
          {isEmergencyActive && (<react_native_1.Animated.View style={[
                styles.emergencyRing,
                buttonSize,
                {
                    transform: [{ scale: pulseAnimation }],
                    opacity: pulseAnimation.interpolate({
                        inputRange: [1, 1.3],
                        outputRange: [0.6, 0],
                    }),
                },
            ]}/>)}
        </react_native_1.TouchableOpacity>
      </react_native_1.Animated.View>

      {/* Label */}
      {showLabel && (<react_native_1.View style={styles.labelContainer}>
          <RText_1.default style={styles.label}>
            {isEmergencyActive ? "Emergency Active" : "Emergency"}
          </RText_1.default>
        </react_native_1.View>)}
    </react_native_1.View>);
}
var styles = react_native_1.StyleSheet.create({
    emergencyButton: {
        backgroundColor: colors_1.default["red-600"],
        borderRadius: 35,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 3,
        borderColor: colors_1.default["red-500"],
        shadowColor: colors_1.default["red-600"],
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 8,
    },
    emergencyButtonActive: {
        backgroundColor: colors_1.default["red-700"],
        borderColor: colors_1.default["red-400"],
        shadowColor: colors_1.default["red-400"],
        shadowOpacity: 0.6,
        shadowRadius: 12,
        elevation: 12,
    },
    emergencyRing: {
        position: "absolute",
        borderRadius: 35,
        borderWidth: 2,
        borderColor: colors_1.default["red-400"],
        backgroundColor: "transparent",
    },
    emergencyStatusOverlay: {
        position: "absolute",
        top: -45,
        left: -20,
        right: -20,
        zIndex: 1,
    },
    blurView: {
        borderRadius: 20,
        overflow: "hidden",
        backgroundColor: "rgba(0,0,0,0.8)",
    },
    statusContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 8,
        paddingHorizontal: 12,
        gap: 6,
    },
    statusText: {
        color: colors_1.default["red-400"],
        fontSize: 12,
        fontWeight: "600",
    },
    labelContainer: {
        marginTop: 8,
        alignItems: "center",
    },
    label: {
        color: colors_1.default["zinc-400"],
        fontSize: 12,
        fontWeight: "600",
        textAlign: "center",
    },
});
