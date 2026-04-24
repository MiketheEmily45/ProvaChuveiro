let imagem = require('../../../assets/Chuveiro.png');

import React from 'react';

import { View, Image, Text } from 'react-native';
import { styles } from './LogoStyle';

export function Logo() {
  return (
    <View style={{alignItems: 'center'}}>
        <Image 
            source={imagem}
            style={styles.logo}
        />
        <Text style={styles.titulo}>
            Pegada de Carbono
        </Text>
    </View>
  );
}