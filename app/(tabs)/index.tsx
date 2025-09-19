import { SafeAreaView } from "react-native";
import { WebView } from "react-native-webview";

export default function Home() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <WebView source={{ uri: "https://cfarrell-notes-multiplatform-fe7ff2d5075b.herokuapp.com/login.html" }} />
      
    </SafeAreaView>
  );
}


