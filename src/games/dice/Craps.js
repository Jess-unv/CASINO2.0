// src/games/dice/Craps.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Craps({ navigation }) {
  const [coins, setCoins] = useState(1000);
  const [bet, setBet] = useState(0);
  const [dice1, setDice1] = useState(1);
  const [dice2, setDice2] = useState(1);
  const [gameState, setGameState] = useState('betting');
  const [result, setResult] = useState('');

  const diceFaces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

  const placeBet = (amount) => {
    if (coins >= amount) {
      setBet(amount);
      setCoins(coins - amount);
      setGameState('rolling');
    }
  };

  const rollDice = () => {
    const roll1 = Math.floor(Math.random() * 6) + 1;
    const roll2 = Math.floor(Math.random() * 6) + 1;
    const total = roll1 + roll2;

    setDice1(roll1);
    setDice2(roll2);

    let winAmount = 0;
    let resultText = '';

    if (total === 7 || total === 11) {
      winAmount = bet * 2;
      resultText = `¡Ganas! ${total} - Recibes ${winAmount} coins`;
    } else if (total === 2 || total === 3 || total === 12) {
      resultText = `Craps! ${total} - Pierdes la apuesta`;
    } else {
      winAmount = bet;
      resultText = `Punto ${total} - Recuperas tu apuesta`;
    }

    if (winAmount > 0) {
      setCoins(coins + winAmount);
    }

    setResult(resultText);
    setGameState('result');
  };

  const resetGame = () => {
    setBet(0);
    setGameState('betting');
    setResult('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFD700" />
        </TouchableOpacity>
        <Text style={styles.coins}>💰 {coins} coins</Text>
      </View>

      <Text style={styles.title}>🎲 Craps</Text>

      <View style={styles.diceContainer}>
        <Text style={styles.dice}>{diceFaces[dice1 - 1]}</Text>
        <Text style={styles.dice}>{diceFaces[dice2 - 1]}</Text>
      </View>

      <Text style={styles.total}>Total: {dice1 + dice2}</Text>

      {result ? <Text style={styles.result}>{result}</Text> : null}

      <View style={styles.controls}>
        {gameState === 'betting' && (
          <View style={styles.betContainer}>
            <Text style={styles.betTitle}>Selecciona tu apuesta:</Text>
            <View style={styles.betButtons}>
              {[10, 25, 50, 100].map(amount => (
                <TouchableOpacity
                  key={amount}
                  style={[styles.betButton, coins < amount && styles.disabledButton]}
                  onPress={() => placeBet(amount)}
                  disabled={coins < amount}
                >
                  <Text style={styles.betButtonText}>{amount}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {gameState === 'rolling' && (
          <TouchableOpacity style={styles.rollButton} onPress={rollDice}>
            <Text style={styles.rollButtonText}>Lanzar Dados</Text>
          </TouchableOpacity>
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
  diceContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  dice: {
    fontSize: 80,
    marginHorizontal: 10,
  },
  total: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  result: {
    color: '#FFD700',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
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
  rollButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  rollButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 18,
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