import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCoins } from '../context/CoinsContext';

export default function TransferScreen({ navigation }) {
  const { manekiCoins, addCoins, getTransactionHistory } = useCoins();
  const [customAmount, setCustomAmount] = useState('');

  const quickAmounts = [1000, 5000, 10000, 25000, 50000, 100000];

  const handleQuickDeposit = (amount) => {
    const newBalance = addCoins(amount, `Recarga de ${amount.toLocaleString()} MC`);
    Alert.alert(
      '¡Recarga Exitosa!',
      `Has agregado ${amount.toLocaleString()} Maneki Coins a tu cuenta.\n\nNuevo saldo: ${newBalance.toLocaleString()} MC`,
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  const handleCustomDeposit = () => {
    const amount = parseInt(customAmount.replace(/,/g, ''));
    if (isNaN(amount) || amount <= 0) {
      Alert.alert('Error', 'Por favor ingresa una cantidad válida');
      return;
    }

    if (amount > 1000000) {
      Alert.alert('Error', 'La cantidad máxima por recarga es 1,000,000 MC');
      return;
    }

    handleQuickDeposit(amount);
    setCustomAmount('');
  };

  const formatNumberInput = (text) => {
    // Remover todo excepto números
    const numbers = text.replace(/[^0-9]/g, '');
    // Formatear con separadores de miles
    return numbers.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recargar Fichas</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Saldo Actual */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>SALDO ACTUAL</Text>
          <Text style={styles.balanceAmount}>{manekiCoins.toLocaleString()} MC</Text>
          <View style={styles.balanceSubtext}>
            <Ionicons name="diamond" size={16} color="#FFD700" />
            <Text style={styles.balanceSubtextText}>Maneki Coins</Text>
          </View>
        </View>

        {/* Cantidades Rápidas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>RECARGA RÁPIDA</Text>
          <View style={styles.quickAmountsGrid}>
            {quickAmounts.map(amount => (
              <TouchableOpacity
                key={amount}
                style={styles.amountButton}
                onPress={() => handleQuickDeposit(amount)}
              >
                <Text style={styles.amountText}>+{amount.toLocaleString()}</Text>
                <Text style={styles.amountSubtext}>MC</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Cantidad Personalizada */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CANTIDAD PERSONALIZADA</Text>
          <View style={styles.customAmountContainer}>
            <TextInput
              style={styles.customInput}
              placeholder="0"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={customAmount}
              onChangeText={(text) => setCustomAmount(formatNumberInput(text))}
              maxLength={9}
            />
            <Text style={styles.currencyText}>MC</Text>
          </View>
          <TouchableOpacity 
            style={[
              styles.customButton,
              !customAmount && styles.customButtonDisabled
            ]}
            onPress={handleCustomDeposit}
            disabled={!customAmount}
          >
            <Ionicons name="add-circle" size={20} color="#000" />
            <Text style={styles.customButtonText}>RECARGAR {customAmount || '0'} MC</Text>
          </TouchableOpacity>
        </View>

        {/* Información */}
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color="#FFD700" />
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Información Importante</Text>
            <Text style={styles.infoText}>
              • Las Maneki Coins son fichas virtuales para disfrutar de los juegos.{'\n'}
              • No tienen valor monetario real.{'\n'}
              • Las recargas son instantáneas.{'\n'}
              • Límite máximo por recarga: 1,000,000 MC
            </Text>
          </View>
        </View>

        {/* Botón de Historial */}
        <TouchableOpacity 
          style={styles.historyButton}
          onPress={() => navigation.navigate('Wallet')}
        >
          <Ionicons name="time" size={20} color="#FFD700" />
          <Text style={styles.historyButtonText}>VER HISTORIAL DE TRANSACCIONES</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F0F',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 2,
    borderBottomColor: '#FFD700',
  },
  headerTitle: {
    color: '#FFD700',
    fontSize: 20,
    fontWeight: 'bold',
  },
  backButton: {
    padding: 5,
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  balanceCard: {
    backgroundColor: '#1a1a1a',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 3,
    borderColor: '#FFD700',
    elevation: 8,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  balanceLabel: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 10,
    fontWeight: '600',
  },
  balanceAmount: {
    color: '#FFD700',
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  balanceSubtext: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  balanceSubtextText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    letterSpacing: 1,
  },
  quickAmountsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  amountButton: {
    width: '48%',
    backgroundColor: '#8B0000',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#FFD700',
    elevation: 4,
  },
  amountText: {
    color: '#FFD700',
    fontSize: 20,
    fontWeight: 'bold',
  },
  amountSubtext: {
    color: '#FFF',
    fontSize: 14,
    marginTop: 5,
    opacity: 0.8,
  },
  customAmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    paddingHorizontal: 20,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#FFD700',
    height: 60,
  },
  customInput: {
    flex: 1,
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  currencyText: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  customButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#32CD32',
    padding: 18,
    borderRadius: 15,
    gap: 10,
    elevation: 4,
  },
  customButtonDisabled: {
    backgroundColor: '#666',
  },
  customButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 15,
    alignItems: 'flex-start',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  infoContent: {
    flex: 1,
    marginLeft: 15,
  },
  infoTitle: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  infoText: {
    color: '#FFF',
    fontSize: 14,
    lineHeight: 20,
  },
  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(139, 0, 0, 0.3)',
    padding: 18,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#FFD700',
    gap: 10,
    marginBottom: 20,
  },
  historyButtonText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: 'bold',
  },
});