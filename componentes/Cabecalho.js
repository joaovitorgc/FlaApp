import React from 'react';

import {
    View,
    Text,
    StyleSheet, Image,
} from 'react-native';

export default function Cabecalho({ titulo }) {
    return (
        <View style={styles.cabecalho}>

            <Image
            source={require('../assets/Fla.webp')}
            style={styles.urubu}/>

            <Text style={styles.titulo}>
                {titulo}
            </Text>

            <Text style={styles.subtitulo}>
                O MAIOR DO BRASIL
            </Text>

        </View>
    );
}

const styles = StyleSheet.create({
    cabecalho: {
        backgroundColor: '#000000',
        paddingTop: 45,
        paddingBottom: 20,
        alignItems: 'center',
    },

    urubu: {
        width: 60,
        height: 60,
    },

    titulo: {
        color: '#ffffff',
        fontSize: 26,
        fontWeight: 'bold',
        marginTop: 5,
    },

    subtitulo: {
        color: '#e30613',
        fontSize: 12,
        fontWeight: 'bold',
        marginTop: 5,
    },
});