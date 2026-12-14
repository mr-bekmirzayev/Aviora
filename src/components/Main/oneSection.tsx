import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function OneSection() {
  return (
    <>
      <View style={styles.sahifaKartalari}>
        <View>
          <Pressable
            style={{
              backgroundColor: "white",
              borderBottomLeftRadius: 30,
              borderTopLeftRadius: 0,
              borderTopRightRadius: 30,
              borderBottomRightRadius: 0,
              paddingVertical: 5,
              paddingHorizontal: 20,
            }}
            onPress={() => {
              router.push("/");
            }}
          >
            <Text
              style={{
                color: "black",
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: 2,
                textAlign: "start",
                fontSize: 28,
              }}
            >
              Aviora
            </Text>
            <Text style={styles.sahifaIzohi}>Sizning Birinchi Sahifangiz</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              router.push("/music");
            }}
          >
            <Text style={styles.matn}>AviMusic</Text>
          </Pressable>
        </View>
        <View>
          <Pressable
            onPress={() => {
              router.push("/AIFriend");
            }}
          >
            <Text style={styles.matn}>AviAI</Text>
            <Text style={styles.sahifaIzohi3}></Text>
          </Pressable>
          <Pressable
            style={{
              backgroundColor: "white",
              borderTopRightRadius: 30,
              borderBottomLeftRadius: 30,
              paddingVertical: 5,
              paddingHorizontal: 20,
            }}
            onPress={() => {
              router.push("/AviMemory");
            }}
          >
            <Text
              style={{
                color: "black",
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: 2,
                textAlign: "start",
                fontSize: 27,
              }}
            >
              AviCute
            </Text>
            <Text style={styles.sahifaIzohi2}>bu yerda tavfsif</Text>
          </Pressable>
        </View>
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  matn: {
    color: "white",
    fontWeight: 900,
    textTransform: "capitalize",
    letterSpacing: 2,
    textAlign: "center",
    fontSize: 28,
  },
  sahifaIzohi: {
    borderLeftWidth: 2,
    borderLeftColor: "black",
    paddingHorizontal: 4,
    fontSize: 10,
    textShadowColor: "black",
    textShadowOffset: 10,
    textShadowRadius: 10,
  },
  sahifaIzohi2: {
    borderRightWidth: 2,
    textAlign: "end",
    borderRightColor: "black",
    paddingHorizontal: 4,
    fontSize: 10,
    textShadowColor: "black",
    textShadowOffset: 10,
    textShadowRadius: 10,
  },
  sahifaIzohi3: {
    borderRightWidth: 2,
    textAlign: "end",
    borderRightColor: "black",
    paddingHorizontal: 4,
    fontSize: 10,
    color: "white",
    textShadowColor: "black",
    textShadowOffset: 10,
    textShadowRadius: 10,
  },
  sahifaKartalari: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30
  },
});
