import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MusicScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.headerTitle}>
        <Text style={styles.title}>AviMusic</Text>
        <Text style={styles.subtitle}>
          Sizning o'z musiqa pleyeringiz {"\n"}
          <Text style={{ color: "white", fontWeight: "900" }}>
            va o'z sahifangiz
          </Text>
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#09090D",
  },
  headerTitle: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    paddingRight: 5,
    letterSpacing: 5,
  },
  subtitle: {
    color: "grey",
    fontStyle: "italic",
    borderLeftColor: "white",
    borderLeftWidth: 2,
    paddingLeft: 5,
    fontWeight: "500",
    fontSize: 10,
  },
});
