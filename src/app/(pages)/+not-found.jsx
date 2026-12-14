import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import NotFoundIcon from "../../components/icons/NotFoundIcon";

export default function NotFound() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const fadeAnimTwo = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);
  useEffect(() => {
    Animated.timing(fadeAnimTwo, {
      toValue: 1,
      duration: 5000,
      useNativeDriver: true,
    }).start();
  }, [fadeAnimTwo]);
  return (
    <>
      <SafeAreaView style={styles.screen}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={styles.notFoundText}>
            Upss!? <Text style={{ color: "grey" }}>Sahifa</Text>
          </Text>
          <Text
            style={[
              styles.notFoundText,
              {
                color: "red",
                textShadowColor: "red",
                textShadowOffset: { width: 0, height: 0 },
                textShadowRadius: 5,
                padding: 5,
                fontWeight: "bold",
                fontSize: 25,
              },
            ]}
          >
            Topilmadi
          </Text>
        </View>
        <View style={{ marginTop: 20 }}>
          <NotFoundIcon />
          <Animated.View style={[{ opacity: fadeAnim }]}>
            <MaterialCommunityIcons
              name="exclamation-thick"
              size={24}
              style={styles.exclamationIcon}
            />
          </Animated.View>
          <Animated.View style={[{ opacity: fadeAnimTwo }]}>
            <MaterialCommunityIcons
              name="exclamation-thick"
              size={24}
              style={styles.exclamationIcon2}
            />
          </Animated.View>
        </View>
        <View style={{position: "absolute", bottom: 20, width: 250}}>
          <Text style={{ color: "grey", textAlign: "center", fontSize: 10}}>
          Afsuski ushbu sahifa topilmadi, mavjud bo'lmagan sahifaga o'tib
          ketdingiz{" "}

          <Link style={{textDecorationColor: "#0077ff", textDecorationLine: "underline"}} href="/">
            <Text style={{ color: "#0077ff" }}>Asosiy sahifaga o'tish</Text>
          </Link>
          .
        </Text>
        </View>
        
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },
  exclamationIcon: {
    color: "red",
    fontSize: 50,
    fontWeight: "bold",
    padding: 10,
    textShadowColor: "red",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
    position: "absolute",
    right: -0,
    top: -185,
    transform: [{ rotate: "15deg" }],
  },
  exclamationIcon2: {
    color: "darkred",
    fontSize: 50,
    fontWeight: "bold",
    padding: 10,
    textShadowColor: "darkred",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
    position: "absolute",
    right: -35,
    top: -160,
    transform: [{ rotate: "40deg" }],
  },
  notFoundText: {
    color: "white",
    fontWeight: 900,
    fontSize: 25,
  },
  notFoundIcon: {
    zIndex: -1,
    fontSize: 72,
    color: "darkgrey",
  },
});
