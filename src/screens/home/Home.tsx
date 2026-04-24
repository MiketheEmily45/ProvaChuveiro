import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from 'react-native';
import React from 'react';
import consumoMensal from '../../services/ConsumoMensal';
import calcularPegadaEmissao from '../../services/Pegada';
import calcularEmissao from '../../services/EmissaoCO2';
import calcularGasto from '../../services/Gasto';
import { Logo } from '../../components/logo/Logo';
import { styles } from './HomeStyle';



export default function Home() {
    const [tempo, setTempo] = React.useState('');
    const [frequencia, setFrequencia] = React.useState('');
    const [resultado1, setResultado1] = React.useState(0);
    const [resultado2, setResultado2] = React.useState(0);
    const [resultado3, setResultado3] = React.useState(0);
    const [resultado4, setResultado4] = React.useState('');

    const Resultado = () => {
        setResultado1(consumoMensal(parseInt(tempo), parseInt(frequencia)));
        setResultado2(calcularEmissao(consumoMensal(parseInt(tempo), parseInt(frequencia))));
        setResultado4(calcularPegadaEmissao(calcularEmissao(consumoMensal(parseInt(tempo), parseInt(frequencia))))); 
        setResultado3(calcularGasto(consumoMensal(parseInt(tempo), parseInt(frequencia))));}
    return (
        <View style={styles.container}>
            <Logo />
            <TextInput style={styles.input} keyboardType='numeric' placeholder="Insira o tempo de banho" value={tempo} onChangeText={setTempo}/>
            <TextInput style={styles.input} keyboardType='numeric' placeholder="Insira quantos por dia" value={frequencia} onChangeText={setFrequencia}/>
            <Button title='Calcular' onPress={() => {
                Resultado();
            }
        } />
            <Text style={styles.resultado}>Consumo Mensal: {resultado1} kWh</Text>
            <Text style={styles.resultado}>Emissão de CO2: {resultado2} kg</Text>
            <Text style={styles.resultado}>Gasto Mensal: R$ {resultado3}</Text>
            <Text style={styles.resultado}>{resultado4}</Text>
        </View>
    )
}