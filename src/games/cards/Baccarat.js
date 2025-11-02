// src/games/cards/Baccarat.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Baccarat({ navigation }) {
  const [coins, setCoins] = useState(1000);
  const [bet, setBet] = useState(0);
  const [betType, setBetType] = useState(''); // player, banker, tie
  const [playerCards, setPlayerCards] = useState([]);
  const [bankerCards, setBankerCards] = useState([]);
  const [gameState, setGameState] = useState('betting');
  const [result, setResult] = useState('');

  const cardValues = {
    'A': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, 
    '10': 0, 'J': 0, 'Q': 0, 'K': 0
  };

  const suits = ['♠️', '♥️', '♦️', '♣️'];

  const calculateScore = (cards) => {
    return cards.reduce((total, card) => total + cardValues[card.value], 0) % 10;
  };

  const dealCard = () => {
    const values = Object.keys(cardValues);
    const value = values[Math.floor(Math.random() * values.length)];
    const suit = suits[Math.floor(Math.random() * suits.length)];
    return { value, suit };
  };

  const placeBet = (amount, type) => {
    if (coins < amount) return;
    
    setBet(amount);
    setBetType(type);
    setCoins(coins - amount);
    setGameState('dealing');
    
    // Repartir cartas iniciales
    const playerCard1 = dealCard();
    const playerCard2 = dealCard();
    const bankerCard1 = dealCard();
    const bankerCard2 = dealCard();

    const newPlayerCards = [playerCard1, playerCard2];
    const newBankerCards = [bankerCard1, bankerCard2];

    setPlayerCards(newPlayerCards);
    setBankerCards(newBankerCards);

    // Calcular puntuaciones
    const playerScore = calculateScore(newPlayerCards);
    const bankerScore = calculateScore(newBankerCards);

    // Reglas del Baccarat para tercera carta
    let playerThirdCard = null;
    let bankerThirdCard = null;

    if (playerScore <= 5) {
      playerThirdCard = dealCard();
      newPlayerCards.push(playerThirdCard);
    }

    if (bankerScore <= 5) {
      bankerThirdCard = dealCard();
      newBankerCards.push(bankerThirdCard);
    }

    const finalPlayerScore = calculateScore(newPlayerCards);
    const finalBankerScore = calculateScore(newBankerCards);

    // Determinar ganador
    let winner = '';
    if (finalPlayerScore > finalBankerScore) winner = 'player';
    else if (finalBankerScore > finalPlayerScore) winner = 'banker';
    else winner = 'tie';

    // Calcular premio
    let winAmount = 0;
    if (winner === type) {
      if (type === 'player') winAmount = amount * 2;
      else if (type === 'banker') winAmount = Math.floor(amount * 1.95); // Comisión 5%
      else if (type === 'tie') winAmount = amount * 9;
    }

    if (winAmount > 0) {
      setCoins(coins + winAmount);
      setResult(`¡${winner.toUpperCase()} gana! +${winAmount} coins`);
    } else {
      setResult(`${winner.toUpperCase()} gana. Sin premio`);
    }

    setGameState('result');
  };

  const resetGame = () => {
    setBet(0);
    setBetType('');
    setPlayerCards([]);
    setBankerCards([]);
    setGameState('betting');
    setResult('');
  };

  const renderCard = (card, index) => (
    <View key={index} style={styles.card}>
      <Text style={styles.cardValue}>{card.value}</Text>
      <Text style={styles.cardSuit}>{card.suit}</Text>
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

      <Text style={styles.title}>🎲 Baccarat</Text>

      {/* Área de apuestas */}
      {gameState === 'betting' && (
        <View style={styles.betContainer}>
          <Text style={styles.betTitle}>Selecciona tu apuesta:</Text>
          <View style={styles.betOptions}>
            <TouchableOpacity 
              style={[styles.betOption, { backgroundColor: '#2563EB' }]}
              onPress={() => placeBet(50, 'player')}
            >
              <Text style={styles.betOptionText}>Jugador (x2)</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.betOption, { backgroundColor: '#DC2626' }]}
              onPress={() => placeBet(50, 'banker')}
            >
              <Text style={styles.betOptionText}>Banco (x1.95)</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.betOption, { backgroundColor: '#059669' }]}
              onPress={() => placeBet(50, 'tie')}
            >
              <Text style={styles.betOptionText}>Empate (x9)</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Cartas del Jugador */}
      {playerCards.length > 0 && (
        <View style={styles.area}>
          <Text style={styles.areaTitle}>Jugador: {calculateScore(playerCards)}</Text>
          <View style={styles.cardsContainer}>
            {playerCards.map((card, index) => renderCard(card, index))}
          </View>
        </View>
      )}

      {/* Cartas del Banco */}
      {bankerCards.length > 0 && (
        <View style={styles.area}>
          <Text style={styles.areaTitle}>Banco: {calculateScore(bankerCards)}</Text>
          <View style={styles.cardsContainer}>
            {bankerCards.map((card, index) => renderCard(card, index))}
          </View>
        </View>
      )}

      {result ? <Text style={styles.result}>{result}</Text> : null}

      {gameState === 'result' && (
        <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
          <Text style={styles.resetButtonText}>Jugar Otra Vez</Text>
        </TouchableOpacity>
      )}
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
  betContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  betTitle: {
    color: '#FFF',
    fontSize: 18,
    marginBottom: 20,
  },
  betOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  betOption: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 10,
    minWidth: 100,
    alignItems: 'center',
  },
  betOptionText: {
    color: '#FFF',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  area: {
    alignItems: 'center',
    marginVertical: 15,
  },
  areaTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  card: {
    width: 60,
    height: 80,
    backgroundColor: '#FFF',
    borderRadius: 8,
    margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  cardValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardSuit: {
    fontSize: 20,
  },
  result: {
    color: '#FFD700',
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 20,
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    alignSelf: 'center',
  },
  resetButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});