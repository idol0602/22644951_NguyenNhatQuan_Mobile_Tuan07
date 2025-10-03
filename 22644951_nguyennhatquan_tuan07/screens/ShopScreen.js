import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

const bikes = [
  { id: "1", name: "Pinarello", price: 1800, category: "Roadbike", image: require("../assets/bione-removebg-preview.png") },
  { id: "2", name: "Pina Mountai", price: 1700, category: "Mountain", image: require("../assets/bitwo-removebg-preview.png") },
  { id: "3", name: "Pina Bike", price: 1500, category: "Roadbike", image: require("../assets/bithree_removebg-preview.png") },
  { id: "4", name: "Pinarello", price: 1900, category: "Mountain", image: require("../assets/bifour_-removebg-preview.png") },
  { id: "5", name: "Pinarello", price: 2700, category: "Roadbike", image: require("../assets/bithree_removebg-preview.png") },
  { id: "6", name: "Pinarello", price: 1350, category: "Mountain", image: require("../assets/bitwo-removebg-preview.png") },
];

export default function ShopScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredBikes =
    selectedCategory === "All"
      ? bikes
      : bikes.filter((item) => item.category === selectedCategory);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>The world’s Best Bike</Text>

      <View style={styles.filterRow}>
        {["All", "Roadbike", "Mountain"].map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.filterButton,
              selectedCategory === cat && styles.activeFilter,
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === cat && styles.activeFilterText,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredBikes}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Detail", { bike: item })}
          >
            <Image source={item.image} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>${item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10, color: "red" },

  filterRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
  },
  filterButton: {
    borderWidth: 1,
    borderColor: "red",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 15,
    marginHorizontal: 5,
  },
  filterText: { color: "red", fontWeight: "bold" },
  activeFilter: { backgroundColor: "red" },
  activeFilterText: { color: "#fff" },

  card: {
    flex: 1,
    margin: 8,
    backgroundColor: "rgb(248, 230, 229)",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
  },
  image: { width: 100, height: 80, resizeMode: "contain" },
  name: { fontSize: 14, fontWeight: "bold", marginTop: 5 },
  price: { color: "orange", fontWeight: "600" },
});
