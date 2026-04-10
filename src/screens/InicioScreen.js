import { View, Text, StyleSheet } from 'react-native';

export default function InicioScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>🏠</Text>
            <Text style={styles.nome}>Portal Educa</Text>
            <Text style={styles.subtitulo}>Seja bem-vindo ao app Portal Educa!</Text>
            <Text style={styles.mensagem}>
                Um aplicativo simples e de fácil uso para alunos acessarem informações importantes
                do dia a dia.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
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
    subtitulo: {
        fontSize: 16,
        color: '#64748b',
        marginTop: 8,
        textAlign: 'center',
    },
    mensagem: {
        fontSize: 16,
        color: '#64748b',
        marginTop: 8,
        textAlign: 'center',
        paddingHorizontal: 20,
    },
});
