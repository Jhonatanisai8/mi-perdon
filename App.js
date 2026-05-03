import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  const [yesScale, setYesScale] = useState(1);

  const handlerNoPress = () => {
    setYesScale((prevScale) => prevScale + 0.5);
  };

  const hanlderYesPress = () => {
    Alert.alert("Yeee!", "Sabia que me perdonarias, te amo mucho <3 ❤️");
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Me perdonas?</Text>
      <Image
        style={styles.image}
        source={{
          uri: "https://preview.redd.it/byfgajreyenf1.jpeg?auto=webp&s=42a88b1e96f3473226e0ddf9509b02f815055295",
        }}
      ></Image>
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          onPress={hanlderYesPress}
          style={[
            styles.btnYes,
            {
              transform: [{ scale: yesScale }],
            },
          ]}
        >
          <Text style={styles.btnText}>Si</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handlerNoPress} style={styles.btnNo}>
          <Text style={styles.btnText}>No</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#333",
  },
  image: {
    width: 250,
    height: 250,
    marginBottom: 50,
    borderRadius: 20,
  },
  buttonsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  btnYes: {
    backgroundColor: "#4CAF50",
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 10,
    marginRight: 20,
  },
  btnNo: {
    backgroundColor: "#F44336",
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 10,
  },
  btnText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
