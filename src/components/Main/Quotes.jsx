import { FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import { Animated, ScrollView, StyleSheet, Text, View } from "react-native";
import { fetchQuotes } from "../quotes";

export default function Quotes() {
  const [quotes, setQutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    async function loadQuotes() {
      try {
        const data = await fetchQuotes();
        setQutes(data);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadQuotes();
  }, []);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(progress, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: false,
        }),
        Animated.timing(progress, {
          toValue: 0,
          duration: 1800,
          useNativeDriver: false,
        }),
      ]),
    );

    loop.start();
    return () => loop.stop();
  }, [progress]);

  if (loading) return <Text style={{ color: "white" }}>yuklanmoqda...</Text>;
  if (error) return <Text style={{ color: "white" }}>{error} salom</Text>;

  const borderColor = progress.interpolate({
    inputRange: [0, 0.5, 1, 1.5],
    outputRange: ["white", "darkgrey", "red", "darkred"],
  });

  return (
    <View>
      <Animated.View
        style={{
          borderWidth: 0.5,
          borderColor,
          borderRadius: 12,
          shadowColor: "#000000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 8,
          elevation: 4,
        }}
      />
      <LinearGradient
        colors={["#000000", "#00000000"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{
          width: 120,
          height: 130,
          position: "absolute",
          zIndex: 1,
          pointerEvents: "none",
          top: 20,
        }}
      />
      <ScrollView
        horizontal
        overScrollMode="never"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          gap: 12,
          paddingHorizontal: 16,
          justifyContent: "center",
          flexDirection: "row",
          marginTop: 20,
        }}
      >
        {quotes.map((data, index) => {
          const isLastQuote = index === quotes.length - 1;
          return (
            <View
              key={data?.id}
              style={[
                styles.quoteCard,
                isLastQuote && styles.lastQuote,
                {
                  backgroundColor:
                    data.quoteBg == "danger"
                      ? "red"
                      : data.quoteBg == "succes"
                        ? "green"
                        : "#1f1e1e",
                },
              ]}
            >
              <View style={styles.quoteIcon}>
                <FontAwesome5 name="quote-right" size={24} color="black" />
              </View>
              <Text
                style={{
                  color: data.quoteBg == "danger"
                      ? "black"
                      : data.quoteBg == "succes"
                        ? "white"
                        : "white",
                  textAlignVertical: "top",
                  borderLeftColor: "#ff6a00",
                  borderLeftWidth: 3,
                  paddingLeft: 10,
                  textTransform: data?.textTransform,
                  backgroundColor:
                    data.quoteBg == "danger"
                      ? "white"
                      : data.quoteBg == "succes"
                        ? "black"
                        : "normal",
                  borderBottomRightRadius: 15,
                  paddingTop: 10,
                }}
              >
                {data?.text ?? ""}
                {(data?.text?.length ?? 0) >= 120 ? "..." : null}
              </Text>
              <Text style={styles.authorStyle}>{data?.author ?? ""}</Text>
            </View>
          );
        })}
      </ScrollView>
      <LinearGradient
        colors={["#00000000", "#000000"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{
          width: 100,
          height: 130,
          position: "absolute",
          zIndex: 1,
          pointerEvents: "none",
          right: 0,
          top: 20,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  quoteIcon: {
    position: "absolute",
    right: 15,
    top: 20,
    opacity: 0.7,
    zIndex: 1,
  },
  authorStyle: {
    color: "white",
    position: "absolute",
    right: 10,
    top: 0,
    color: "grey",
    fontSize: 10,
  },
  quoteCard: {
    flexDirection: "row",
    gap: 10,
    width: 250,
    backgroundColor: "#36333184",
    transform: [{ translateX: 15 }],
    padding: 8,
    borderRadius: 11,
    paddingTop: 15,
    // paddingBottom: 15
  },
  lastQuote: {
    marginRight: 30,
  },
});
