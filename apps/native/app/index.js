"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = App;
var expo_status_bar_1 = require("expo-status-bar");
var react_native_1 = require("react-native");
var colors_1 = require("../styles/colors");
var expo_router_1 = require("expo-router");
var RText_1 = require("../components/RText");
var Button_1 = require("../components/ui/Button");
var _a = react_native_1.Dimensions.get("window"), width = _a.width, height = _a.height;
function App() {
    return (<react_native_1.View style={styles.container}>
      <react_native_1.View style={styles.gradient}>
        {/* Header Section */}
        <react_native_1.View style={styles.headerSection}>
          <react_native_1.View style={styles.iconContainer}>
            <RText_1.default style={styles.iconEmoji}>🧭</RText_1.default>
          </react_native_1.View>
          <RText_1.default style={styles.hero}>TourSafe</RText_1.default>
          <RText_1.default style={styles.tagline}>Your Trusted Travel Companion</RText_1.default>
          <RText_1.default style={styles.description}>
            Experience worry-free travel with our comprehensive safety platform.
            Get real-time location tracking, instant emergency support, and
            connect with verified travel companions worldwide.
          </RText_1.default>
        </react_native_1.View>

        {/* Action Section */}
        <react_native_1.View style={styles.actionSection}>
          <expo_router_1.Link href={"/register"} asChild>
            <Button_1.default value="Get Started" width={width * 0.8} onSubmit={function () { expo_router_1.router.push('/dashboard'); }} variant="primary"/>
          </expo_router_1.Link>

          <react_native_1.View style={styles.loginContainer}>
            <RText_1.default style={styles.loginText}>Already have an account?</RText_1.default>
            <expo_router_1.Link href={"/login"} asChild>
              <Button_1.default value="Sign In" width={width * 0.8} onSubmit={function () { expo_router_1.router.push('/register'); }} variant="outline"/>
            </expo_router_1.Link>
          </react_native_1.View>
        </react_native_1.View>

        {/* Footer */}
        <react_native_1.View style={styles.footer}>
          <RText_1.default style={styles.footerText}>Safe travels start here 🌍</RText_1.default>
        </react_native_1.View>
      </react_native_1.View>
      <expo_status_bar_1.StatusBar style="light"/>
    </react_native_1.View>);
}
var styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
    },
    gradient: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 40,
        backgroundColor: colors_1.default["zinc-950"],
        position: "relative",
    },
    headerSection: {
        flex: 2,
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 40,
    },
    iconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: colors_1.default["blue-600"],
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 32,
        shadowColor: colors_1.default["blue-500"],
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 12,
        borderWidth: 3,
        borderColor: colors_1.default["blue-400"],
    },
    iconEmoji: {
        fontSize: 42,
        color: colors_1.default["zinc-100"],
    },
    hero: {
        color: colors_1.default["zinc-100"],
        fontSize: 48,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 12,
        letterSpacing: 1.5,
        textShadowColor: colors_1.default["zinc-900"],
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    tagline: {
        color: colors_1.default["blue-400"],
        fontSize: 20,
        textAlign: "center",
        marginBottom: 24,
        fontWeight: "500",
        letterSpacing: 0.5,
    },
    description: {
        color: colors_1.default["zinc-400"],
        fontSize: 16,
        textAlign: "center",
        lineHeight: 26,
        paddingHorizontal: 20,
        maxWidth: width * 0.9,
        letterSpacing: 0.3,
    },
    actionSection: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 16,
        paddingVertical: 32,
    },
    loginContainer: {
        alignItems: "center",
        gap: 16,
        marginTop: 24,
    },
    loginText: {
        color: colors_1.default["zinc-400"],
        fontSize: 16,
        textAlign: "center",
        fontWeight: "400",
    },
    footer: {
        alignItems: "center",
        paddingBottom: 20,
        paddingTop: 20,
    },
    footerText: {
        color: colors_1.default["zinc-500"],
        fontSize: 14,
        textAlign: "center",
        fontStyle: "italic",
        letterSpacing: 0.5,
    },
});
