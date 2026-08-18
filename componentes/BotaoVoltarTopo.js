import React from 'react';

import {
    TouchableOpacity,
    Text,
    StyleSheet,
} from 'react-native';

export default function BotaoVoltarTopo({ aoPressionar }) {
    return (
        <TouchableOpacity
            style={styles.botao}
            onPress={aoPressionar}
        >
            <Text style={styles.texto}>
                ↑ Voltar ao topo
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    botao: {
        backgroundColor: '#000000',
        padding: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 5,
    },

    texto: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
});