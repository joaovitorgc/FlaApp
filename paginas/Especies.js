import React from 'react';

import {
    View,
    ScrollView,
    StyleSheet,
} from 'react-native';

import Cabecalho from '../componentes/Cabecalho';
import Cartao from '../componentes/Cartao';

export default function Especies() {
    return (
        <View style={styles.container}>

            <ScrollView>

                <Cabecalho titulo="Espécies de Urubu" />

                <View style={styles.conteudo}>

                    <Cartao
                        titulo=" Urubu-de-cabeça-preta"
                        texto="Uma das espécies mais conhecidas do Brasil. Possui plumagem escura e cabeça sem penas."
                    />

                    <Cartao
                        titulo=" Urubu-de-cabeça-vermelha"
                        texto="Possui cabeça avermelhada e pode ser encontrado em diversas regiões."
                    />

                    <Cartao
                        titulo=" Urubu-rei"
                        texto="Uma espécie maior, com corpo predominantemente branco e cabeça bastante colorida."
                    />

                    <Cartao
                        titulo=" Urubu-de-cabeça-amarela"
                        texto="Possui cabeça amarelada e pode viver em áreas abertas e florestais."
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
});