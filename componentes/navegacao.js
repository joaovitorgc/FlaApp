import React from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function Navegacao({
                                      paginaAtual,
                                      mudarPagina,
                                  }) {
    return (
        <View style={styles.navegacao}>

            <TouchableOpacity
                style={styles.botao}
                onPress={() => mudarPagina('home')}
            >
                <Ionicons
                    name="home-outline"
                    size={22}
                    color={paginaAtual === 'home' ? '#e30613' : '#777777'}
                />

                <Text
                    style={[
                        styles.texto,
                        paginaAtual === 'home' && styles.ativo,
                    ]}
                >
                    Início
                </Text>
            </TouchableOpacity>


            <TouchableOpacity
                style={styles.botao}
                onPress={() => mudarPagina('curiosidades')}
            >
                <Ionicons
                    name="bulb-outline"
                    size={22}
                    color={paginaAtual === 'curiosidades' ? '#e30613' : '#777777'}
                />

                <Text
                    style={[
                        styles.texto,
                        paginaAtual === 'curiosidades' && styles.ativo,
                    ]}
                >
                    Curiosidades
                </Text>
            </TouchableOpacity>


            <TouchableOpacity
                style={styles.botao}
                onPress={() => mudarPagina('especies')}
            >
                <Ionicons
                    name="paw-outline"
                    size={22}
                    color={paginaAtual === 'especies' ? '#e30613' : '#777777'}
                />

                <Text
                    style={[
                        styles.texto,
                        paginaAtual === 'especies' && styles.ativo,
                    ]}
                >
                    Espécies
                </Text>
            </TouchableOpacity>


            <TouchableOpacity
                style={styles.botao}
                onPress={() => mudarPagina('imagens')}
            >
                <Ionicons
                    name="images-outline"
                    size={22}
                    color={paginaAtual === 'imagens' ? '#e30613' : '#777777'}
                />

                <Text
                    style={[
                        styles.texto,
                        paginaAtual === 'imagens' && styles.ativo,
                    ]}
                >
                    Imagens
                </Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    navegacao: {
        height: 70,
        backgroundColor: '#ffffff',

        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',

        borderTopWidth: 1,
        borderTopColor: '#dddddd',

        elevation: 10,
    },

    botao: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },

    texto: {
        fontSize: 11,
        color: '#777777',
        fontWeight: '600',
        marginTop: 3,
    },

    ativo: {
        color: '#e30613',
        fontWeight: 'bold',
    },
});