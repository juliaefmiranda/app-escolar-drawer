import { View, Text, StyleSheet } from 'react-native';

export default function TarefasScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>📝</Text>
            <Text style={styles.nome}>Tarefas</Text>

            <View style={styles.tarefasBox}>
                <Text style={styles.tarefaTitulo}>Entregar atividade de lógica</Text>
                <Text style={styles.tarefasDescricao}>Finalizar exercícios e enviar no sistema</Text>
            </View>

            <View style={styles.tarefasBox}>
                <Text style={styles.tarefaTitulo}>Revisar navegação</Text>
                <Text style={styles.tarefasDescricao}>Testar Drawer Navigation no app</Text>
            </View>

            <View style={styles.tarefasBox}>
                <Text style={styles.tarefaTitulo}>Atualizar projeto</Text>
                <Text style={styles.tarefasDescricao}>Subir alterações no GitHub</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#f0f4ff',
        padding: 20,
        justifyContent: 'center'
    },
    emoji: {
        fontSize: 48,
        marginBottom: 12,
    },
    nome: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1e40af',
        marginBottom: 20,
    },
    tarefasBox: {
        width: '100%',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        elevation: 3,
    },
    tarefaTitulo: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1e40af',
    },
    tarefasDescricao: {
        fontSize: 14,
        color: '#64748b',
        marginTop: 5,
    },
});
