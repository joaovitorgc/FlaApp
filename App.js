import React, { useState, useEffect } from 'react';

import {
    View,
    StyleSheet,
} from 'react-native';

import * as NavigationBar from 'expo-navigation-bar';

import Home from './paginas/Home';
import Curiosidades from './paginas/Curiosidades';
import Especies from './paginas/Especies';
import Imagens from './paginas/Imagens';

import Navegacao from './componentes/navegacao.js';

export default function App() {
    const [pagina, setPagina] = useState('home');

    useEffect(() => {
        NavigationBar.setVisibilityAsync('hidden');
        NavigationBar.setBehaviorAsync('overlay-swipe');
    }, []);

    function mostrarPagina() {
        if (pagina === 'home') {
            return <Home />;
        }

        if (pagina === 'curiosidades') {
            return <Curiosidades />;
        }

        if (pagina === 'especies') {
            return <Especies />;
        }

        if (pagina === 'imagens') {
            return <Imagens />;
        }
    }

    return (
        <View style={styles.container}>

            <View style={styles.conteudo}>
                {mostrarPagina()}
            </View>

            <Navegacao
                paginaAtual={pagina}
                mudarPagina={setPagina}
            />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eeeeee',
    },

    conteudo: {
        flex: 1,
    },
});