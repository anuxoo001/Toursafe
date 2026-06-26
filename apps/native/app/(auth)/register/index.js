"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = register;
var react_native_1 = require("react-native");
var colors_1 = require("../../../styles/colors");
var RegisterForm_1 = require("../../../components/ui/RegisterForm");
function register() {
    return (<react_native_1.View style={styles.container}>
      <RegisterForm_1.default />
    </react_native_1.View>);
}
var styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
    },
    textStyle: {
        textAlign: "center",
        marginTop: 10,
        color: colors_1.default["zinc-500"]
    }
});
