"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = RText;
var react_native_1 = require("react-native");
var colors_1 = require("../styles/colors");
function RText(_a) {
    var children = _a.children, style = _a.style;
    return (<react_native_1.Text style={[styles.text, style]}>
      {children}
    </react_native_1.Text>);
}
var styles = react_native_1.StyleSheet.create({
    text: {
        color: colors_1.default['zinc-100'],
        fontSize: 16,
    },
});
