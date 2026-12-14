import OneSection from "@/components/Main/oneSection";
import { useEffect, useRef } from "react";
import { Animated, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Quotes from "../../components/Main/Quotes";

export default function HomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 5000,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);
  return (
    <>
      <SafeAreaView style={styles.screen}>
        <ScrollView
          contentContainerStyle={{ paddingHorizontal: 10 }}
          scrollEventThrottle={16}
          onScroll={(e) => console.log(e.nativeEvent.contentOffset.y)}
        >
          <Animated.View style={[{ opacity: fadeAnim }]}>
            <View style={styles.headerTitle}>
              <Text style={styles.title}>AVIORA</Text>
              <Text style={styles.pageTtitle}>
                Sizning Asosiy Sahifangiz{"\n"}
                <Text style={{ color: "white", fontWeight: "900" }}>
                  va kayfiyatingiz
                </Text>
              </Text>
            </View>
          </Animated.View>
          <OneSection />
          <Quotes />
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#000000",
    shadowColor: "white",
    shadowOffset: {height: 0, width: 0},
    shadowOpacity: 1.2,
    shadowRadius: 21
  },
  headerTitle: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    // justifyContent: "space-between"
  },
  pageTtitle: {
    color: "grey",
    fontStyle: "italic",
    borderLeftColor: "white",
    borderLeftWidth: 2,
    paddingLeft: 5,
    fontWeight: "500",
    fontSize: 10,
  },
  content: {
    paddingHorizontal: 10,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 25,
    paddingRight: 5,
    fontWeight: "800",
    letterSpacing: 7,
  },
});
