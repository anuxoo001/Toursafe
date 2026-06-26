"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Dashboard;
var expo_router_1 = require("expo-router");
var react_native_1 = require("react-native");
var colors_1 = require("../../styles/colors");
var RText_1 = require("../../components/RText");
var Button_1 = require("../../components/ui/Button");
var storage_1 = require("../../utils/storage");
var expo_status_bar_1 = require("expo-status-bar");
var react_1 = require("react");
var EmergencyContext_1 = require("../../contexts/EmergencyContext");
var EmergencyAlert_1 = require("../../components/EmergencyAlert");
var _a = react_native_1.Dimensions.get("window"), width = _a.width, height = _a.height;
function Dashboard() {
    var _a = (0, react_1.useState)(false), sidebarVisible = _a[0], setSidebarVisible = _a[1];
    var sidebarAnimation = (0, react_1.useRef)(new react_native_1.Animated.Value(-width * 0.85)).current;
    var overlayAnimation = (0, react_1.useRef)(new react_native_1.Animated.Value(0)).current;
    var _b = (0, EmergencyContext_1.useEmergency)(), isEmergencyActive = _b.isEmergencyActive, triggerEmergency = _b.triggerEmergency, cancelEmergency = _b.cancelEmergency;
    (0, react_1.useEffect)(function () {
        react_native_1.Animated.parallel([
            react_native_1.Animated.timing(sidebarAnimation, {
                toValue: sidebarVisible ? 0 : -width * 0.85,
                duration: 300,
                useNativeDriver: true,
            }),
            react_native_1.Animated.timing(overlayAnimation, {
                toValue: sidebarVisible ? 1 : 0,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start();
    }, [sidebarVisible]);
    var toggleSidebar = function () {
        setSidebarVisible(!sidebarVisible);
    };
    var closeSidebar = function () {
        setSidebarVisible(false);
    };
    var handleLogout = function () {
        react_native_1.Alert.alert("Sign Out", "Are you sure you want to sign out?", [
            {
                text: "Cancel",
                style: "cancel",
            },
            {
                text: "Sign Out",
                style: "destructive",
                onPress: function () {
                    (0, storage_1.removeData)();
                    expo_router_1.router.replace("/");
                },
            },
        ]);
    };
    var handleEmergency = function () {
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
                        react_native_1.Alert.alert("Emergency Alert Sent!", "Your location and emergency alert have been sent to your contacts and local authorities. Help is on the way.");
                    },
                },
            ]);
        }
    };
    return (<react_native_1.View style={styles.container}>
      <expo_status_bar_1.StatusBar style="light"/>

      {/* Sidebar Overlay */}
      {sidebarVisible && (<react_native_1.Animated.View style={[styles.overlay, { opacity: overlayAnimation }]}>
          <react_native_1.TouchableOpacity style={styles.overlayTouchable} onPress={closeSidebar} activeOpacity={1}/>
        </react_native_1.Animated.View>)}

      <react_native_1.ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header Section with Menu Button */}
        <react_native_1.View style={styles.header}>
          <react_native_1.TouchableOpacity style={styles.menuButton} onPress={toggleSidebar}>
            <RText_1.default style={styles.menuIcon}>☰</RText_1.default>
          </react_native_1.TouchableOpacity>

          <react_native_1.View style={styles.welcomeSection}>
            <RText_1.default style={styles.welcomeText}>Welcome to</RText_1.default>
            <RText_1.default style={styles.appTitle}>TourSafe</RText_1.default>
            <RText_1.default style={styles.subtitle}>Your Travel Safety Dashboard</RText_1.default>
          </react_native_1.View>

          <react_native_1.View style={styles.statusCard}>
            <react_native_1.View style={styles.statusIndicator}>
              <react_native_1.View style={styles.statusDot}/>
              <RText_1.default style={styles.statusText}>You're Safe & Connected</RText_1.default>
            </react_native_1.View>
          </react_native_1.View>
        </react_native_1.View>

        {/* Quick Actions Section */}
        <react_native_1.View style={styles.section}>
          <RText_1.default style={styles.sectionTitle}>Quick Actions</RText_1.default>
          <RText_1.default style={styles.sectionDescription}>
            Essential safety tools at your fingertips
          </RText_1.default>

          <react_native_1.View style={styles.quickActionsGrid}>
            <react_native_1.TouchableOpacity style={[
            styles.emergencyButton,
            isEmergencyActive ? styles.emergencyButtonActive : {},
        ]} onPress={handleEmergency}>
              <react_native_1.View style={styles.actionIconContainer}>
                <RText_1.default style={styles.actionIcon}>
                  {isEmergencyActive ? "�️" : "�🚨"}
                </RText_1.default>
              </react_native_1.View>
              <RText_1.default style={styles.actionTitle}>
                {isEmergencyActive ? "Emergency Active" : "Emergency"}
              </RText_1.default>
              <RText_1.default style={styles.actionSubtitle}>
                {isEmergencyActive ? "Tap to cancel" : "Send instant alert"}
              </RText_1.default>
            </react_native_1.TouchableOpacity>

            <expo_router_1.Link href={"/dashboard/map"} asChild>
              <react_native_1.TouchableOpacity style={styles.actionCard}>
                <react_native_1.View style={styles.actionIconContainer}>
                  <RText_1.default style={styles.actionIcon}>🗺️</RText_1.default>
                </react_native_1.View>
                <RText_1.default style={styles.actionTitle}>Live Map</RText_1.default>
                <RText_1.default style={styles.actionSubtitle}>Track your location</RText_1.default>
              </react_native_1.TouchableOpacity>
            </expo_router_1.Link>
          </react_native_1.View>
        </react_native_1.View>
      </react_native_1.ScrollView>

      {/* Sidebar */}
      <react_native_1.Animated.View style={[
            styles.sidebar,
            { transform: [{ translateX: sidebarAnimation }] },
        ]}>
        <react_native_1.View style={styles.sidebarHeader}>
          <RText_1.default style={styles.sidebarTitle}>Menu</RText_1.default>
          <react_native_1.TouchableOpacity style={styles.closeSidebarButton} onPress={closeSidebar}>
            <RText_1.default style={styles.closeSidebarText}>✕</RText_1.default>
          </react_native_1.TouchableOpacity>
        </react_native_1.View>

        <react_native_1.ScrollView style={styles.sidebarScrollView} contentContainerStyle={styles.sidebarScrollContent} showsVerticalScrollIndicator={false}>
          {/* Account Section */}
          <react_native_1.View style={styles.sidebarSection}>
            <RText_1.default style={styles.sidebarSectionTitle}>Account</RText_1.default>

            <react_native_1.TouchableOpacity style={styles.sidebarMenuItem}>
              <react_native_1.View style={styles.sidebarMenuIcon}>
                <RText_1.default style={styles.sidebarMenuEmoji}>👤</RText_1.default>
              </react_native_1.View>
              <react_native_1.View style={styles.sidebarMenuContent}>
                <RText_1.default style={styles.sidebarMenuTitle}>Profile Settings</RText_1.default>
                <RText_1.default style={styles.sidebarMenuSubtitle}>
                  Manage your profile
                </RText_1.default>
              </react_native_1.View>
            </react_native_1.TouchableOpacity>

            <react_native_1.TouchableOpacity style={styles.sidebarMenuItem}>
              <react_native_1.View style={styles.sidebarMenuIcon}>
                <RText_1.default style={styles.sidebarMenuEmoji}>📞</RText_1.default>
              </react_native_1.View>
              <react_native_1.View style={styles.sidebarMenuContent}>
                <RText_1.default style={styles.sidebarMenuTitle}>
                  Emergency Contacts
                </RText_1.default>
                <RText_1.default style={styles.sidebarMenuSubtitle}>
                  Manage emergency contacts
                </RText_1.default>
              </react_native_1.View>
            </react_native_1.TouchableOpacity>
          </react_native_1.View>

          {/* Safety Features Section */}
          <react_native_1.View style={styles.sidebarSection}>
            <RText_1.default style={styles.sidebarSectionTitle}>Safety Features</RText_1.default>
            <RText_1.default style={styles.sidebarSectionDescription}>
              How TourSafe keeps you protected
            </RText_1.default>

            <react_native_1.View style={styles.featuresContainer}>
              <react_native_1.View></react_native_1.View>

              <react_native_1.View style={styles.featureCard}>
                <react_native_1.View style={styles.featureIconContainer}>
                  <RText_1.default style={styles.featureIcon}>📍</RText_1.default>
                </react_native_1.View>
                <react_native_1.View style={styles.featureContent}>
                  <RText_1.default style={styles.featureTitle}>
                    Real-time Location Tracking
                  </RText_1.default>
                  <RText_1.default style={styles.featureDescription}>
                    Share your live location with trusted contacts and emergency
                    services.
                  </RText_1.default>
                </react_native_1.View>
              </react_native_1.View>

              <react_native_1.View style={styles.featureCard}>
                <react_native_1.View style={styles.featureIconContainer}>
                  <RText_1.default style={styles.featureIcon}>👥</RText_1.default>
                </react_native_1.View>
                <react_native_1.View style={styles.featureContent}>
                  <RText_1.default style={styles.featureTitle}>
                    Travel Companion Network
                  </RText_1.default>
                  <RText_1.default style={styles.featureDescription}>
                    Connect with verified travelers and local guides for safer
                    journeys.
                  </RText_1.default>
                </react_native_1.View>
              </react_native_1.View>

              <react_native_1.View style={styles.featureCard}>
                <react_native_1.View style={styles.featureIconContainer}>
                  <RText_1.default style={styles.featureIcon}>🚨</RText_1.default>
                </react_native_1.View>
                <react_native_1.View style={styles.featureContent}>
                  <RText_1.default style={styles.featureTitle}>Emergency Response</RText_1.default>
                  <RText_1.default style={styles.featureDescription}>
                    One-tap emergency alerts to authorities and your emergency
                    contacts.
                  </RText_1.default>
                </react_native_1.View>
              </react_native_1.View>

              <react_native_1.View style={styles.featureCard}>
                <react_native_1.View style={styles.featureIconContainer}>
                  <RText_1.default style={styles.featureIcon}>🛡️</RText_1.default>
                </react_native_1.View>
                <react_native_1.View style={styles.featureContent}>
                  <RText_1.default style={styles.featureTitle}>Safety Monitoring</RText_1.default>
                  <RText_1.default style={styles.featureDescription}>
                    24/7 monitoring of your travel status with automated
                    check-ins.
                  </RText_1.default>
                </react_native_1.View>
              </react_native_1.View>

              <react_native_1.View style={styles.featureCard}>
                <react_native_1.View style={styles.featureIconContainer}>
                  <RText_1.default style={styles.featureIcon}>🌍</RText_1.default>
                </react_native_1.View>
                <react_native_1.View style={styles.featureContent}>
                  <RText_1.default style={styles.featureTitle}>Global Coverage</RText_1.default>
                  <RText_1.default style={styles.featureDescription}>
                    Worldwide support and local emergency service integration.
                  </RText_1.default>
                </react_native_1.View>
              </react_native_1.View>

              <react_native_1.View style={styles.featureCard}>
                <react_native_1.View style={styles.featureIconContainer}>
                  <RText_1.default style={styles.featureIcon}>🔒</RText_1.default>
                </react_native_1.View>
                <react_native_1.View style={styles.featureContent}>
                  <RText_1.default style={styles.featureTitle}>Privacy Protection</RText_1.default>
                  <RText_1.default style={styles.featureDescription}>
                    Your location data is encrypted and only shared with
                    approved contacts.
                  </RText_1.default>
                </react_native_1.View>
              </react_native_1.View>
            </react_native_1.View>
          </react_native_1.View>

          {/* Sign Out Section */}
          <react_native_1.View style={styles.sidebarSection}>
            <Button_1.default value="Sign Out" width="100%" onSubmit={handleLogout} variant="outline"/>
          </react_native_1.View>
        </react_native_1.ScrollView>
      </react_native_1.Animated.View>

      {/* Global Emergency Alert - Small floating button */}
      <EmergencyAlert_1.default position="top-right" size="small" showLabel={false}/>
    </react_native_1.View>);
}
var styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors_1.default["zinc-950"],
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    overlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        zIndex: 1,
    },
    overlayTouchable: {
        flex: 1,
    },
    header: {
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 30,
        position: "relative",
    },
    menuButton: {
        position: "absolute",
        top: 70,
        left: 24,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors_1.default["zinc-800"],
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: colors_1.default["zinc-700"],
        zIndex: 1,
    },
    menuIcon: {
        color: colors_1.default["zinc-100"],
        fontSize: 20,
        fontWeight: "bold",
    },
    welcomeSection: {
        alignItems: "center",
        marginBottom: 24,
        marginTop: 20,
    },
    welcomeText: {
        color: colors_1.default["zinc-400"],
        fontSize: 16,
        textAlign: "center",
        marginBottom: 8,
    },
    appTitle: {
        color: colors_1.default["zinc-100"],
        fontSize: 36,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 8,
        letterSpacing: 1,
        textShadowColor: colors_1.default["zinc-900"],
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    subtitle: {
        color: colors_1.default["blue-400"],
        fontSize: 18,
        textAlign: "center",
        fontWeight: "500",
    },
    statusCard: {
        backgroundColor: colors_1.default["zinc-900"],
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: colors_1.default["zinc-800"],
    },
    statusIndicator: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    statusDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: colors_1.default["green-500"],
        marginRight: 12,
        shadowColor: colors_1.default["green-500"],
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    statusText: {
        color: colors_1.default["zinc-100"],
        fontSize: 16,
        fontWeight: "600",
    },
    section: {
        paddingHorizontal: 24,
        marginBottom: 40,
    },
    sectionTitle: {
        color: colors_1.default["zinc-100"],
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 8,
    },
    sectionDescription: {
        color: colors_1.default["zinc-400"],
        fontSize: 16,
        marginBottom: 20,
        lineHeight: 22,
    },
    quickActionsGrid: {
        flexDirection: "row",
        gap: 16,
        justifyContent: "space-between",
    },
    emergencyButton: {
        flex: 1,
        backgroundColor: colors_1.default["red-600"],
        borderRadius: 16,
        padding: 20,
        alignItems: "center",
        borderWidth: 2,
        borderColor: colors_1.default["red-500"],
        shadowColor: colors_1.default["red-600"],
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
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
    actionCard: {
        flex: 1,
        backgroundColor: colors_1.default["zinc-800"],
        borderRadius: 16,
        padding: 20,
        alignItems: "center",
        borderWidth: 1,
        borderColor: colors_1.default["zinc-700"],
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 6,
    },
    actionIconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: colors_1.default["zinc-700"],
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
    },
    actionIcon: {
        fontSize: 28,
    },
    actionTitle: {
        color: colors_1.default["zinc-100"],
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 4,
        textAlign: "center",
    },
    actionSubtitle: {
        color: colors_1.default["zinc-400"],
        fontSize: 14,
        textAlign: "center",
    },
    // Sidebar Styles
    sidebar: {
        position: "absolute",
        top: 0,
        left: 0,
        width: width * 0.85,
        height: height,
        backgroundColor: colors_1.default["zinc-900"],
        zIndex: 2,
        borderRightWidth: 1,
        borderRightColor: colors_1.default["zinc-700"],
    },
    sidebarHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: colors_1.default["zinc-800"],
    },
    sidebarTitle: {
        color: colors_1.default["zinc-100"],
        fontSize: 24,
        fontWeight: "bold",
    },
    closeSidebarButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: colors_1.default["zinc-800"],
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: colors_1.default["zinc-700"],
    },
    closeSidebarText: {
        color: colors_1.default["zinc-400"],
        fontSize: 16,
        fontWeight: "bold",
    },
    sidebarScrollView: {
        flex: 1,
    },
    sidebarScrollContent: {
        paddingBottom: 40,
    },
    sidebarSection: {
        paddingHorizontal: 20,
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderBottomColor: colors_1.default["zinc-800"],
    },
    sidebarSectionTitle: {
        color: colors_1.default["zinc-100"],
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 4,
    },
    sidebarSectionDescription: {
        color: colors_1.default["zinc-400"],
        fontSize: 14,
        marginBottom: 16,
        lineHeight: 20,
    },
    sidebarMenuItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        backgroundColor: colors_1.default["zinc-800"],
        marginBottom: 8,
        borderWidth: 1,
        borderColor: colors_1.default["zinc-700"],
    },
    sidebarMenuIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors_1.default["blue-600"],
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    sidebarMenuEmoji: {
        fontSize: 20,
    },
    sidebarMenuContent: {
        flex: 1,
    },
    sidebarMenuTitle: {
        color: colors_1.default["zinc-100"],
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 2,
    },
    sidebarMenuSubtitle: {
        color: colors_1.default["zinc-400"],
        fontSize: 12,
    },
    // Feature Cards (reused from previous implementation)
    featuresContainer: {
        gap: 12,
    },
    featureCard: {
        backgroundColor: colors_1.default["zinc-800"],
        borderRadius: 12,
        padding: 16,
        flexDirection: "row",
        alignItems: "flex-start",
        borderWidth: 1,
        borderColor: colors_1.default["zinc-700"],
    },
    featureIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors_1.default["blue-600"],
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
        flexShrink: 0,
    },
    featureIcon: {
        fontSize: 20,
    },
    featureContent: {
        flex: 1,
    },
    featureTitle: {
        color: colors_1.default["zinc-100"],
        fontSize: 14,
        fontWeight: "bold",
        marginBottom: 4,
    },
    featureDescription: {
        color: colors_1.default["zinc-400"],
        fontSize: 12,
        lineHeight: 16,
    },
});
