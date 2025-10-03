import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function DetailScreen({ route }) {
  const { bike } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.imgContainer}>
        <Image source={bike.image} style={styles.image} />
      </View>
      <Text style={styles.name}>{bike.name}</Text>
      <Text style={styles.price}>${bike.price}</Text>
      <Text style={styles.desc}>
        It is a very important form of writing as we write almost everything in
        paragraphs, be it an answer, essay, story, emails, etc.
      </Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  imgContainer: {backgroundColor: "rgb(248, 230, 229)", padding: 10, width: "100%", alignItems: "center"},
  container: { flex: 1, alignItems: "center" },
  image: { width: 250, height: 200, resizeMode: "contain",backgroundColor:"rgb(248, 230, 229)" },
  name: { fontSize: 20, fontWeight: "bold", marginVertical: 10 },
  price: { fontSize: 18, color: "green" },
  desc: { marginTop: 10, textAlign: "center" },
  button: {
    marginTop: 20,
    backgroundColor: "red",
    padding: 12,
    borderRadius: 8,
    width: "80%",
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
