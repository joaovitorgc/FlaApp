import React from 'react';

import {
    View,
    Text,
    ScrollView,
    StyleSheet,
} from 'react-native';

import Cabecalho from '../componentes/Cabecalho';
import Cartao from '../componentes/Cartao';

export default function Home() {
    return (
        <View style={styles.container}>

            <ScrollView>

                <Cabecalho titulo="Urubu do Flamengo" />

                <View style={styles.conteudo}>

                    <Text style={styles.titulo}>
                        Bem-vindo ao mundo do Urubu! 🦅
                    </Text>

                    <Text style={styles.texto}>
                        Conheça a história, as curiosidades e as
                        espécies de urubus.
                    </Text>

                    <Cartao
                        titulo="🔴⚫ O mascote"
                        texto="O Urubu se tornou um dos símbolos mais conhecidos da torcida do Flamengo."
                    />

                    <Cartao
                        titulo="🏆 História"
                        texto="O personagem ganhou grande popularidade entre os torcedores durante os anos 1960."
                    />

                    <Cartao
                        titulo="❤️ Paixão"
                        texto="Hoje o Urubu representa a paixão e a identidade da torcida rubro-negra."
                    />

                </View>

            </ScrollView>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eeeeee',
    },

    conteudo: {
        padding: 20,
    },

    titulo: {
        fontSize: 23,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 10,
    },

    texto: {
        fontSize: 16,
        color: '#555555',
        lineHeight: 23,
        marginBottom: 20,
    },
});