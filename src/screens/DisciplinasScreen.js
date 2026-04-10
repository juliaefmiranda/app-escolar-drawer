import { View, Text, StyleSheet } from 'react-native';

export default function DisciplinasScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>📖</Text>
            <Text style={styles.nome}>Disciplinas:</Text>
            <Text style={styles.disciplina}>Português</Text>
            <Text style={styles.disciplina}>Inglês</Text>
            <Text style={styles.disciplina}>React Native</Text>
            <Text style={styles.disciplina}>Banco de Dados</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#f0f4ff',
    },
    emoji: {
        fontSize: 48,
        marginBottom: 12,
    },
    nome: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1e40af',
    },
    disciplina: {
        fontSize: 16,
        color: '#64748b',
        marginTop: 8,
        textAlign: 'center',
        paddingHorizontal: 20,
    },
});
