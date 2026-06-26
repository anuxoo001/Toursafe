"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = login;
var expo_router_1 = require("expo-router");
var react_native_1 = require("react-native");
var colors_1 = require("../../../styles/colors");
var LoginForm_1 = require("../../../components/ui/LoginForm");
function login() {
    return (<react_native_1.View style={styles.container}>
      <LoginForm_1.default />
      <expo_router_1.Link href={'/auth/register'}>
        <react_native_1.Text style={styles.textStyle}>
          Don't have an account? Sign up
        </react_native_1.Text>
      </expo_router_1.Link>
    </react_native_1.View>);
}
var styles = react_native_1.StyleSheet.create({
    container: {
        flexDirection: "column",
        flex: 1,
        gap: 10,
    },
    textStyle: {
        textAlign: "center",
        marginTop: 10,
        color: colors_1.default["zinc-500"]
    }
});
