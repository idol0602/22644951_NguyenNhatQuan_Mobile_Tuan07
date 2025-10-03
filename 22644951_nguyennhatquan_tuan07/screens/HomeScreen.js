import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        A premium online store for sporter and their stylish choice
      </Text>
      <View style={styles.imgContainer}>
        <Image
         source={require('../assets/bione-removebg-preview.png')}
        style={styles.image}
        />
      </View>
      <Text style={styles.shopTitle}>POWER BIKE SHOP</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Shop")}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { textAlign: "center", margin: 20, fontSize: 16 },
  image: { width: 250, height: 180, resizeMode: "contain", backgroundColor:"rgb(248, 230, 229)" },
  shopTitle: { fontSize: 18, fontWeight: "bold", marginVertical: 20 },
  button: {
    backgroundColor: "red",
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: { color: "#fff", fontSize: 16 },
  imgContainer: {backgroundColor: "rgb(248, 230, 229)", padding: 20, borderRadius: 10}
});
