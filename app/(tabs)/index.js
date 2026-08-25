import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Switch,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';

// opções de taxa de juros
const OPCOES_AMIZADE = [
  { id: '1', rotulo: 'Melhor amigo (Sem juros para os brothers)', taxa: 0.0 },
  { id: '2', rotulo: 'Amigo (5%)', taxa: 0.05 },
  { id: '3', rotulo: 'Colega (10%)', taxa: 0.1 },
  { id: '4', rotulo: 'Desconhecido (25%)', taxa: 0.25 },
];

export default function CalculadoraJuros() {
  
  const [valorEmprestado, setValorEmprestado] = useState('');

  
  const [taxaSelecionada, setTaxaSelecionada] = useState(OPCOES_AMIZADE[0].taxa);

  
  const [arredondar, setArredondar] = useState(false);

  
  const [resultado, setResultado] = useState('0,00');

  
  const calcularTotal = () => {
    
    const valorNumerico = parseFloat(valorEmprestado.replace(',', '.'));

    
    if (isNaN(valorNumerico) || valorNumerico <= 0) {
      setResultado('0,00');
      return;
    }

    // Valor total
    let total = valorNumerico + valorNumerico * taxaSelecionada;

    // Arredonda
    if (arredondar) {
      total = Math.ceil(total);
    }

    //padrao
    setResultado(total.toFixed(2).replace('.', ','));
  };

  return (
    <SafeAreaView style={styles.container}>
      
      <StatusBar backgroundColor="#5e35b1" barStyle="light-content" />

      
      <View style={styles.header} />

      <ScrollView contentContainerStyle={styles.conteudo}>
       
        <Text style={styles.tituloApp}>Calculadora de juros</Text>

      
        <TextInput
          style={styles.input}
          placeholder="Dinheiro emprestado"
          placeholderTextColor="#888888"
          keyboardType="numeric"
          value={valorEmprestado}
          onChangeText={setValorEmprestado}
        />

        
        <Text style={styles.tituloSecao}>Quanto a pessoa é sua amiga?</Text>

        
        <View style={styles.opcoesContainer}>
          {OPCOES_AMIZADE.map((opcao) => {
            const selecionado = taxaSelecionada === opcao.taxa;
            return (
              <TouchableOpacity
                key={opcao.id}
                style={styles.opcaoItem}
                onPress={() => setTaxaSelecionada(opcao.taxa)}
                activeOpacity={0.7}
              >
                
                <View style={[styles.radioCirculo, selecionado && styles.radioCirculoAtivo]}>
                 
                  {selecionado && <View style={styles.radioPontoInterno} />}
                </View>
                <Text style={styles.rotuloOpcao}>{opcao.rotulo}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        
        <View style={styles.linhaSwitch}>
          <Text style={styles.textoSwitch}>Arredondar?</Text>
          <Switch
            value={arredondar}
            onValueChange={setArredondar}
            trackColor={{ false: '#d1d1d6', true: '#b39ddb' }}
            thumbColor={arredondar ? '#5e35b1' : '#f4f3f4'}
          />
        </View>

        
        <View style={styles.areaResultado}>
          <Text style={styles.textoInstrucao}>A pessoa deve te pagar:</Text>
          <Text style={styles.valorResultado}>R$ {resultado}</Text>
        </View>

        
        <TouchableOpacity style={styles.botaoCalcular} onPress={calcularTotal}>
          <Text style={styles.textoBotao}>Calcular</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  
  header: {
    height: 45,
    backgroundColor: '#5e35b1',
    width: '100%',
  },
  
  conteudo: {
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  
  tituloApp: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 20,
  },
  
  input: {
    borderBottomWidth: 1.5,
    borderBottomColor: '#a0a0a0',
    fontSize: 16,
    paddingVertical: 8,
    marginBottom: 24,
    color: '#000000',
  },
  
  tituloSecao: {
    fontSize: 15,
    fontWeight: '600',
    color: '#c8382c',
    marginBottom: 16,
  },
 
  opcoesContainer: {
    marginBottom: 24,
  },
  
  opcaoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  
  radioCirculo: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#666666',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  
  radioCirculoAtivo: {
    borderColor: '#5e35b1',
  },
  
  radioPontoInterno: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#5e35b1',
  },
  
  rotuloOpcao: {
    fontSize: 14,
    color: '#333333',
    flexShrink: 1,
  },
  
  linhaSwitch: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  
  textoSwitch: {
    fontSize: 16,
    color: '#444444',
  },
  
  areaResultado: {
    alignItems: 'center',
    marginBottom: 28,
  },
  
  textoInstrucao: {
    fontSize: 15,
    color: '#555555',
    marginBottom: 6,
  },
  
  valorResultado: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
 
  botaoCalcular: {
    backgroundColor: '#5e35b1',
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: 'center',
    elevation: 2,
  },
  
  textoBotao: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});