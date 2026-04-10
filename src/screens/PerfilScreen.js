import { View, Text, StyleSheet } from 'react-native';

export default function PerfilScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.nome}>👤 Julia Miranda</Text>
            <Text style={styles.turma}>2TDS1</Text>
            <Text style={styles.curso}>Desenvolvimento de Sistemas</Text>
            <Text style={styles.subtitulo}>
                É uma aluna muito dedicada e apaixonada por desenvolvimento web!
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#f0f4ff',
    },
    nome: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1e40af',
        margin: 30,
    },
    turma: {
        fontSize: 20,
        color: '#334155',
    },
    curso: {
        fontSize: 20,
        color: '#334155',
        margin: 20,
    },
    subtitulo: {
        fontSize: 16,
        color: '#64748b',
        marginTop: 8,
        textAlign: 'center',
        paddingHorizontal: 20,
    },
});
