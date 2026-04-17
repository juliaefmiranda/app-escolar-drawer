import { View, Text, StyleSheet } from "react-native";

export default function PerfilScreen() {
  return (
    <View style={styles.container}>
        <View style={styles.box}>
      <Text style={styles.nome}>👤 Julia Miranda</Text>
      <Text style={styles.turma}>2TDS1</Text>
      <Text style={styles.curso}>Desenvolvimento de Sistemas</Text>
      <Text style={styles.subtitulo}>
        É uma aluna muito dedicada e apaixonada por desenvolvimento web!
      </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f1f5f9",
  },
  box: {
    margin: 24,
    padding: 24,
    borderRadius: 20,
    backgroundColor: "#ffffff",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  nome: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 12,
    textAlign: "center",
  },

  turma: {
    fontSize: 16,
    color: "#2563eb",
    fontWeight: "600",
    marginBottom: 6,
    alignItems: 'center',
    textAlign: 'center'
  },

  curso: {
    fontSize: 15,
    color: "#334155",
    marginBottom: 16,
    textAlign: "center",
  },

  subtitulo: {
    fontSize: 14,
    color: "#64748b",
    textAlign: "center",
    lineHeight: 20,
  },
});
