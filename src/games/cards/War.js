// src/games/cards/War.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function War({ navigation }) {
  const [coins, setCoins] = useState(1000);
  const [bet, setBet] = useState(0);
  const [playerCard, setPlayerCard] = useState(null);
  const [dealerCard, setDealerCard] = useState(null);
  const [gameState, setGameState] = useState('betting');
  const [result, setResult] = useState('');

  const cardValues = {
    '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, 
    '10': 10, 'J': 11, 'Q': 12, 'K': 13, 'A': 14
  };

  const suits = ['♠️', '♥️', '♦️', '♣️'];

  const dealCard = () => {
    const values = Object.keys(cardValues);
    const value = values[Math.floor(Math.random() * values.length)];
    const suit = suits[Math.floor(Math.random() * suits.length)];
    return { value, suit, numeric: cardValues[value] };
  };

  const startGame = (betAmount) => {
    if (coins < betAmount) return;
    
    setBet(betAmount);
    setCoins(coins - betAmount);
    setGameState('playing');
    
    const newPlayerCard = dealCard();
    const newDealerCard = dealCard();
    
    setPlayerCard(newPlayerCard);
    setDealerCard(newDealerCard);

    // Determinar ganador
    let winAmount = 0;
    if (newPlayerCard.numeric > newDealerCard.numeric) {
      winAmount = betAmount * 2;
      setResult(`¡Ganas! ${newPlayerCard.value} vs ${newDealerCard.value} +${winAmount} coins`);
    } else if (newPlayerCard.numeric < newDealerCard.numeric) {
      setResult(`Pierdes. ${newPlayerCard.value} vs ${newDealerCard.value}`);
    } else {
      // Guerra - empate
      winAmount = betAmount * 4;
      setResult(`¡GUERRA! ${newPlayerCard.value} vs ${newDealerCard.value} +${winAmount} coins`);
    }

    if (winAmount > 0) {
      setCoins(coins + winAmount);
    }

    setGameState('result');
  };

  const resetGame = () => {
    setBet(0);
    setPlayerCard(null);
    setDealerCard(null);
    setGameState('betting');
    setResult('');
  };

  const renderCard = (card, title) => (
    <View style={styles.cardArea}>
      <Text style={styles.cardTitle}>{title}</Text>
      <View style={styles.card}>
        <Text style={styles.cardValue}>{card.value}</Text>
        <Text style={styles.cardSuit}>{card.suit}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFD700" />
        </TouchableOpacity>
        <Text style={styles.coins}>💰 {coins} coins</Text>
      </View>

      <Text style={styles.title}>⚔️ War Card Game</Text>

      {/* Cartas */}
      <View style={styles.cardsContainer}>
        {playerCard && renderCard(playerCard, 'Tu Carta')}
        {dealerCard && renderCard(dealerCard, 'Carta del Dealer')}
      </View>

      {result ? <Text style={styles.result}>{result}</Text> : null}

      {/* Controles */}
      <View style={styles.controls}>
        {gameState === 'betting' && (
          <View style={styles.betContainer}>
            <Text style={styles.betTitle}>Selecciona tu apuesta:</Text>
            <View style={styles.betButtons}>
              {[10, 25, 50, 100].map(amount => (
                <TouchableOpacity
                  key={amount}
                  style={[styles.betButton, coins < amount && styles.disabledButton]}
                  onPress={() => startGame(amount)}
                  disabled={coins < amount}
                >
                  <Text style={styles.betButtonText}>{amount}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {gameState === 'result' && (
          <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
            <Text style={styles.resetButtonText}>Jugar Otra Vez</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Reglas */}
      <View style={styles.rules}>
        <Text style={styles.rulesTitle}>Reglas:</Text>
        <Text style={styles.rule}>• Carta más alta gana x2</Text>
        <Text style={styles.rule}>• Empate (GUERRA) gana x4</Text>
        <Text style={styles.rule}>• Carta más baja pierde</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F0F',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    padding: 10,
  },
  coins: {
    color: '#FFD700',
    fontSize: 20,
    fontWeight: 'bold',
  },
  title: {
    color: '#FFD700',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  cardArea: {
    alignItems: 'center',
  },
  cardTitle: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  card: {
    width: 100,
    height: 140,
    backgroundColor: '#FFF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  cardValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  cardSuit: {
    fontSize: 30,
  },
  result: {
    color: '#FFD700',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  controls: {
    alignItems: 'center',
    marginBottom: 30,
  },
  betContainer: {
    alignItems: 'center',
  },
  betTitle: {
    color: '#FFF',
    fontSize: 18,
    marginBottom: 15,
  },
  betButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  betButton: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    margin: 5,
    minWidth: 60,
  },
  betButtonText: {
    color: '#000',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  disabledButton: {
    backgroundColor: '#666',
  },
  resetButton: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  resetButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  rules: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 10,
  },
  rulesTitle: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  rule: {
    color: '#FFF',
    fontSize: 14,
    marginBottom: 5,
  },
});