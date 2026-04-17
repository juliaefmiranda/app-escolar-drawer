import { View, Text, StyleSheet } from "react-native";

export default function DisciplinasScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>📖</Text>
      <Text style={styles.nome}>Disciplinas:</Text>
      <View style={styles.disciplinaBox}>
        <Text style={styles.tarefasDescricao}>- Português</Text>
      </View>

      <View style={styles.disciplinaBox}>
        <Text style={styles.tarefasDescricao}>- Inglês</Text>
      </View>

      <View style={styles.disciplinaBox}>
        <Text style={styles.tarefasDescricao}>- React Native</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f0f4ff",
    padding: 20,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  nome: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1e40af",
    marginBottom: 15,
  },
  disciplinaBox: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  tarefasDescricao: {
    fontSize: 18,
    color: "#64748b",
    marginTop: 5,
    fontWeight: "bold",
  },
});
