// src/games/cards/RedDog.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function RedDog({ navigation }) {
  const [coins, setCoins] = useState(1000);
  const [bet, setBet] = useState(0);
  const [cards, setCards] = useState([]);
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
    setGameState('dealing');
    
    // Repartir dos cartas
    const card1 = dealCard();
    let card2 = dealCard();
    
    // Asegurar que sean diferentes
    while (card1.numeric === card2.numeric) {
      card2 = dealCard();
    }

    setCards([card1, card2]);
    setGameState('playing');
    setResult('');
  };

  const raiseBet = (additionalBet) => {
    if (coins < additionalBet) return;
    
    setBet(bet + additionalBet);
    setCoins(coins - additionalBet);
    
    // Repartir tercera carta
    const thirdCard = dealCard();
    const newCards = [...cards, thirdCard];
    setCards(newCards);
    
    // Determinar resultado
    const [card1, card2, card3] = newCards;
    const spread = Math.abs(card1.numeric - card2.numeric) - 1;
    
    let winAmount = 0;
    if (card3.numeric > Math.min(card1.numeric, card2.numeric) && 
        card3.numeric < Math.max(card1.numeric, card2.numeric)) {
      // Ganó
      if (spread === 1) winAmount = bet * 5;
      else if (spread === 2) winAmount = bet * 4;
      else if (spread === 3) winAmount = bet * 2;
      else winAmount = bet;
      
      setCoins(coins + winAmount);
      setResult(`¡Ganas! +${winAmount} coins`);
    } else {
      setResult('Pierdes la apuesta');
    }
    
    setGameState('result');
  };

  const resetGame = () => {
    setBet(0);
    setCards([]);
    setGameState('betting');
    setResult('');
  };

  const renderCard = (card, index) => (
    <View key={index} style={styles.card}>
      <Text style={styles.cardValue}>{card.value}</Text>
      <Text style={styles.cardSuit}>{card.suit}</Text>
    </View>
  );

  const getSpreadInfo = () => {
    if (cards.length < 2) return null;
    const [card1, card2] = cards;
    const spread = Math.abs(card1.numeric - card2.numeric) - 1;
    
    if (spread === 0) {
      return { message: '¡Cartas consecutivas! Apuesta x5', multiplier: 5 };
    } else if (spread === 1) {
      return { message: 'Spread de 1 - Apuesta x4', multiplier: 4 };
    } else if (spread === 2) {
      return { message: 'Spread de 2 - Apuesta x2', multiplier: 2 };
    } else {
      return { message: `Spread de ${spread} - Apuesta x1`, multiplier: 1 };
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFD700" />
        </TouchableOpacity>
        <Text style={styles.coins}>💰 {coins} coins</Text>
      </View>

      <Text style={styles.title}>🐕 Red Dog</Text>

      {/* Cartas */}
      {cards.length > 0 && (
        <View style={styles.cardsContainer}>
          {cards.map((card, index) => renderCard(card, index))}
        </View>
      )}

      {/* Información del spread */}
      {gameState === 'playing' && cards.length === 2 && (
        <View style={styles.spreadInfo}>
          <Text style={styles.spreadText}>{getSpreadInfo().message}</Text>
        </View>
      )}

      {result ? <Text style={styles.result}>{result}</Text> : null}

      {/* Controles */}
      <View style={styles.controls}>
        {gameState === 'betting' && (
          <View style={styles.betContainer}>
            <Text style={styles.betTitle}>Apuesta inicial:</Text>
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

        {gameState === 'playing' && (
          <View style={styles.raiseContainer}>
            <Text style={styles.raiseTitle}>Aumentar apuesta:</Text>
            <View style={styles.raiseButtons}>
              {[10, 25, 50].map(amount => (
                <TouchableOpacity
                  key={amount}
                  style={[styles.raiseButton, coins < amount && styles.disabledButton]}
                  onPress={() => raiseBet(amount)}
                  disabled={coins < amount}
                >
                  <Text style={styles.raiseButtonText}>+{amount}</Text>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F0F',
    padding: 20,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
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
    marginBottom: 30,
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  card: {
    width: 80,
    height: 120,
    backgroundColor: '#FFF',
    borderRadius: 10,
    marginHorizontal: 10,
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
  spreadInfo: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  spreadText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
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
  raiseContainer: {
    alignItems: 'center',
  },
  raiseTitle: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 10,
  },
  raiseButtons: {
    flexDirection: 'row',
  },
  raiseButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
    marginHorizontal: 5,
  },
  raiseButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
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
});