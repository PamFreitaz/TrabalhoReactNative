import { View, Text, StyleSheet } from "react-native";

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Calcule seu IMC</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "black",
    padding: 20,
    alignItems: "center",
  },
  title: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
