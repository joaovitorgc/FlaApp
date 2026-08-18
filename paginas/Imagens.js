import React from 'react';
import {
    View,
    ScrollView,
    Text,
    StyleSheet,
    Image,
} from 'react-native';

import Cabecalho from '../componentes/Cabecalho';

export default function Imagens() {
    return (
        <View style={styles.container}>
            <ScrollView>
                <Cabecalho titulo="Flamengo" />

                <View style={styles.conteudo}>
                    <Text style={styles.titulo}>Galeria do Urubu</Text>

                    <View style={styles.cardImagem}>
                        <Image
                            source={require('../assets/bh.webp')}
                            style={styles.imagem}
                            resizeMode="cover"
                        />
                        <Text style={styles.legenda}>
                            Bruno Henrique Chororo
                        </Text>
                    </View>

                    <View style={styles.cardImagem}>
                        <Image
                            source={require('../assets/gabigol.jpg')}
                            style={styles.imagem}
                            resizeMode="cover"
                        />
                        <Text style={styles.legenda}>
                            Gabigol
                        </Text>
                    </View>

                    <View style={styles.cardImagem}>
                        <Image
                            source={require('../assets/arrasca.webp')}
                            style={styles.imagem}
                            resizeMode="cover"
                        />
                        <Text style={styles.legenda}>
                            Arrascaeta x Bike
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#EEEEEE',
    },

    conteudo: {
        padding: 20,
    },

    titulo: {
        fontSize: 23,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#000',
    },

    cardImagem: {
        backgroundColor: '#FFF',
        borderRadius: 15,
        overflow: 'hidden',
        marginBottom: 20,
        elevation: 3,
    },

    imagem: {
        width: '100%',
        height: 180,
    },

    legenda: {
        padding: 12,
        fontSize: 15,
        color: '#444',
        textAlign: 'center',
        fontWeight: '600',
    },
});