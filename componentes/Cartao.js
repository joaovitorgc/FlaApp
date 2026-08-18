import React from 'react';

import {
    View,
    Text,
    StyleSheet,
} from 'react-native';

export default function Cartao({ titulo, texto }) {
    return (
        <View style={styles.cartao}>

            <Text style={styles.titulo}>
                {titulo}
            </Text>

            <Text style={styles.texto}>
                {texto}
            </Text>

        </View>
    );
}

const styles = StyleSheet.create({
    cartao: {
        backgroundColor: '#ffffff',
        borderRadius: 15,
        padding: 18,
        marginBottom: 15,

        borderLeftWidth: 5,
        borderLeftColor: '#e30613',

        elevation: 3,
    },

    titulo: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 8,
    },

    texto: {
        fontSize: 14,
        color: '#555555',
        lineHeight: 21,
    },
});