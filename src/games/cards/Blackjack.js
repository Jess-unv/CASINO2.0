// src/games/cards/Blackjack.js
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Blackjack({ navigation }) {
  const [coins, setCoins] = useState(1000);
  const [bet, setBet] = useState(0);
  const [playerCards, setPlayerCards] = useState([]);
  const [dealerCards, setDealerCards] = useState([]);
  const [playerScore, setPlayerScore] = useState(0);
  const [dealerScore, setDealerScore] = useState(0);
  const [gameStatus, setGameStatus] = useState('betting'); // betting, playing, dealer, ended
  const [message, setMessage] = useState('Haz tu apuesta');

  const cardValues = {
    'A': 11, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, 
    '10': 10, 'J': 10, 'Q': 10, 'K': 10
  };

  const suits = ['♠️', '♥️', '♦️', '♣️'];

  const calculateScore = (cards) => {
    let score = cards.reduce((total, card) => total + cardValues[card.value], 0);
    let aces = cards.filter(card => card.value === 'A').length;
    
    while (score > 21 && aces > 0) {
      score -= 10;
      aces--;
    }
    return score;
  };

  const dealCard = () => {
    const values = Object.keys(cardValues);
    const value = values[Math.floor(Math.random() * values.length)];
    const suit = suits[Math.floor(Math.random() * suits.length)];
    return { value, suit };
  };

  const startGame = (betAmount) => {
    if (betAmount > coins || betAmount <= 0) {
      Alert.alert('Error', 'Apuesta inválida');
      return;
    }

    setBet(betAmount);
    setCoins(coins - betAmount);
    
    const playerCard1 = dealCard();
    const playerCard2 = dealCard();
    const dealerCard1 = dealCard();
    const dealerCard2 = dealCard();

    const newPlayerCards = [playerCard1, playerCard2];
    const newDealerCards = [dealerCard1, dealerCard2];

    setPlayerCards(newPlayerCards);
    setDealerCards(newDealerCards);
    
    const playerTotal = calculateScore(newPlayerCards);
    const dealerTotal = calculateScore([dealerCard1]);

    setPlayerScore(playerTotal);
    setDealerScore(dealerTotal);
    setGameStatus('playing');
    setMessage('Tu turno: Pide o Planta');

    // Blackjack natural
    if (playerTotal === 21) {
      setTimeout(() => checkBlackjack(), 1000);
    }
  };

  const checkBlackjack = () => {
    if (playerScore === 21 && playerCards.length === 2) {
      const winAmount = Math.floor(bet * 2.5);
      setCoins(coins + winAmount);
      setGameStatus('ended');
      setMessage(`¡Blackjack! Ganas ${winAmount} coins`);
    }
  };

  const hit = () => {
    const newCard = dealCard();
    const newPlayerCards = [...playerCards, newCard];
    const newScore = calculateScore(newPlayerCards);

    setPlayerCards(newPlayerCards);
    setPlayerScore(newScore);

    if (newScore > 21) {
      setGameStatus('ended');
      setMessage('¡Te pasaste! Pierdes la apuesta');
    } else if (newScore === 21) {
      stand();
    }
  };

  const stand = () => {
    setGameStatus('dealer');
    setMessage('Turno del dealer...');

    setTimeout(() => dealerPlay(), 1000);
  };

  const dealerPlay = () => {
    let currentDealerCards = [...dealerCards];
    let currentDealerScore = calculateScore(currentDealerCards);

    const dealerTurn = () => {
      if (currentDealerScore < 17) {
        const newCard = dealCard();
        currentDealerCards.push(newCard);
        currentDealerScore = calculateScore(currentDealerCards);
        
        setDealerCards([...currentDealerCards]);
        setDealerScore(currentDealerScore);

        setTimeout(dealerTurn, 1000);
      } else {
        determineWinner(currentDealerScore);
      }
    };

    dealerTurn();
  };

  const determineWinner = (finalDealerScore) => {
    let resultMessage = '';
    let winAmount = 0;

    if (finalDealerScore > 21) {
      resultMessage = 'Dealer se pasó! Ganas ' + (bet * 2) + ' coins';
      winAmount = bet * 2;
    } else if (finalDealerScore > playerScore) {
      resultMessage = 'Dealer gana! Pierdes la apuesta';
      winAmount = 0;
    } else if (finalDealerScore < playerScore) {
      resultMessage = '¡Ganas! Recibes ' + (bet * 2) + ' coins';
      winAmount = bet * 2;
    } else {
      resultMessage = 'Empate! Recuperas tu apuesta';
      winAmount = bet;
    }

    setCoins(coins + winAmount);
    setGameStatus('ended');
    setMessage(resultMessage);
  };

  const resetGame = () => {
    setBet(0);
    setPlayerCards([]);
    setDealerCards([]);
    setPlayerScore(0);
    setDealerScore(0);
    setGameStatus('betting');
    setMessage('Haz tu apuesta');
  };

  const renderCard = (card, index, hide = false) => (
    <View key={index} style={styles.card}>
      {hide ? (
        <Text style={styles.cardHidden}>🂠</Text>
      ) : (
        <>
          <Text style={styles.cardValue}>{card.value}</Text>
          <Text style={styles.cardSuit}>{card.suit}</Text>
        </>
      )}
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

      <Text style={styles.title}>♠️ Blackjack ♣️</Text>

      {/* Área del Dealer */}
      <View style={styles.area}>
        <Text style={styles.areaTitle}>Dealer: {gameStatus !== 'playing' ? dealerScore : '?'}</Text>
        <View style={styles.cardsContainer}>
          {dealerCards.map((card, index) => 
            renderCard(card, index, index === 1 && gameStatus === 'playing')
          )}
        </View>
      </View>

      {/* Mensaje del juego */}
      <Text style={styles.message}>{message}</Text>

      {/* Área del Jugador */}
      <View style={styles.area}>
        <Text style={styles.areaTitle}>Jugador: {playerScore}</Text>
        <View style={styles.cardsContainer}>
          {playerCards.map((card, index) => renderCard(card, index))}
        </View>
      </View>

      {/* Controles del juego */}
      <View style={styles.controls}>
        {gameStatus === 'betting' && (
          <View style={styles.betContainer}>
            <Text style={styles.betTitle}>Selecciona tu apuesta:</Text>
            <View style={styles.betButtons}>
              {[10, 50, 100, 500].map(amount => (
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

        {gameStatus === 'playing' && (
          <View style={styles.gameButtons}>
            <TouchableOpacity style={styles.actionButton} onPress={hit}>
              <Text style={styles.actionButtonText}>Pedir</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={stand}>
              <Text style={styles.actionButtonText}>Plantar</Text>
            </TouchableOpacity>
          </View>
        )}

        {gameStatus === 'ended' && (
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
  area: {
    alignItems: 'center',
    marginVertical: 10,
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
    flexWrap: 'wrap',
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
  cardHidden: {
    fontSize: 30,
  },
  message: {
    color: '#FFD700',
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 20,
    fontWeight: 'bold',
  },
  controls: {
    marginTop: 20,
  },
  betContainer: {
    alignItems: 'center',
  },
  betTitle: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 15,
  },
  betButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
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
  gameButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  actionButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  resetButton: {
    backgroundColor: '#2563EB',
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