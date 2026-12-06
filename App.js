import { StatusBar } from "expo-status-bar";
import { SafeAreaView, StyleSheet } from "react-native";
import { WebView } from "react-native-webview";
import { BRANDING_JS } from "./branding";

const SITE_URL = "https://example.org/";

export default function App() {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="light" />
      <WebView
        source={{ uri: SITE_URL }}
        injectedJavaScript={BRANDING_JS}
        injectedJavaScriptBeforeContentLoaded={BRANDING_JS}
        onMessage={() => {}}
        javaScriptEnabled
        domStorageEnabled
        allowsBackForwardNavigationGestures
        startInLoadingState
        style={styles.web}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#2d5a4d" },
  web: { flex: 1 },
});
