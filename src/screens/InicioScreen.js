import { View, Text, StyleSheet } from "react-native";

export default function InicioScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🏠</Text>
      <Text style={styles.nome}>Portal Educa</Text>
      <Text style={styles.subtitulo}>Seja bem-vindo ao app Portal Educa!</Text>
      <View style={styles.inicioBox}>
        <Text style={styles.mensagem}>
          Um aplicativo simples e de fácil uso para alunos acessarem informações
          importantes do dia a dia.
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
    backgroundColor: "#f8fafc",
    paddingHorizontal: 28,
  },
  emoji: {
    fontSize: 60,
    marginBottom: 20,
  },
  nome: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1e40af",
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  subtitulo: {
    fontSize: 16,
    color: "#334155",
    textAlign: "center",
    marginBottom: 20,
  },
  inicioBox: {
    backgroundColor: "#f8fafc", 
    padding: 20,
    borderRadius: 16,
    marginBottom: 10,
    shadowColor: "#013cff",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  mensagem: {
    fontSize: 15,
    color: "#4b5057",
    textAlign: "center",
    lineHeight: 24,
  },
});
