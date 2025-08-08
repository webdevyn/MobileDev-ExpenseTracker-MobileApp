import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style={styles.backgroundCard}>
      <Text>Total Balance</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  backgroundCard: {
    justifyContent: "center", //vertical
    alignItems: "center", //horizontal
    backgroundColor: "green",
    marginHorizontal: 50,
    height: 175,
    borderRadius: 15,
  },
});
