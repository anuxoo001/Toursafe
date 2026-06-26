"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Button;
var react_native_1 = require("react-native");
var colors_1 = require("../../styles/colors");
function Button(_a) {
    var value = _a.value, width = _a.width, onSubmit = _a.onSubmit, disabled = _a.disabled, _b = _a.variant, variant = _b === void 0 ? "primary" : _b;
    var getButtonStyle = function () {
        switch (variant) {
            case "secondary":
                return {
                    backgroundColor: colors_1.default["zinc-700"],
                    borderWidth: 1,
                    borderColor: colors_1.default["zinc-600"],
                };
            case "outline":
                return {
                    backgroundColor: "transparent",
                    borderWidth: 2,
                    borderColor: colors_1.default["blue-500"],
                };
            default: // primary
                return {
                    backgroundColor: colors_1.default["blue-500"],
                    borderWidth: 0,
                };
        }
    };
    var getTextStyle = function () {
        switch (variant) {
            case "outline":
                return {
                    color: colors_1.default["blue-400"],
                };
            default:
                return {
                    color: colors_1.default["zinc-100"],
                };
        }
    };
    return (<react_native_1.TouchableOpacity onPress={function () { return onSubmit(); }} disabled={disabled} style={[
            styles.button,
            getButtonStyle(),
            {
                width: width || "60%",
                opacity: disabled ? 0.6 : 1,
            },
        ]} activeOpacity={0.8}>
      <react_native_1.Text style={[styles.buttonTextLabel, getTextStyle()]}>{value}</react_native_1.Text>
    </react_native_1.TouchableOpacity>);
}
var styles = react_native_1.StyleSheet.create({
    button: {
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 6,
        marginVertical: 6,
    },
    buttonTextLabel: {
        fontSize: 16,
        fontWeight: "600",
        textAlign: "center",
        letterSpacing: 0.5,
    },
});
