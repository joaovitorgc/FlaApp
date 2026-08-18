import React from 'react';

import {
    View,
    ScrollView,
    Text,
    StyleSheet,
} from 'react-native';

import Cabecalho from '../componentes/Cabecalho';
import Cartao from '../componentes/Cartao';

export default function Curiosidades() {
    return (
        <View style={styles.container}>

            <ScrollView>

                <Cabecalho titulo="Curiosidades" />

                <View style={styles.conteudo}>

                    <Cartao
                        titulo="🦅 Você sabia?"
                        texto="O urubu possui uma excelente capacidade de encontrar alimentos."
                    />

                    <Cartao
                        titulo="⚽ Símbolo do Flamengo"
                        texto="O urubu passou a ser utilizado pela torcida do Flamengo como símbolo de forma provocativa."
                    />

                    <Cartao
                        titulo="🏟️ Nos estádios"
                        texto="A imagem do urubu aparece em bandeiras, faixas e outros materiais da torcida."
                    />

                    <Cartao
                        titulo="🔴⚫ Identidade"
                        texto="Atualmente o urubu representa orgulho, paixão e identificação com o Flamengo."
                    />

                    <Text style={styles.final}>
                        Mengão até morrer! 🔴⚫
                    </Text>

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

    final: {
        textAlign: 'center',
        fontSize: 20,
        fontWeight: 'bold',
        color: '#e30613',
        marginVertical: 20,
    },
});