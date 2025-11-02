// src/games/cards/Poker.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Poker({ navigation }) {
  const [coins, setCoins] = useState(1000);
  const [bet, setBet] = useState(50);
  const [gameState, setGameState] = useState('betting');

  const placeBet = () => {
    if (coins >= bet) {
      setCoins(coins - bet);
      setGameState('playing');
      // Lógica del poker aquí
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

      <Text style={styles.title}>🎴 Texas Hold'em Poker</Text>

      {gameState === 'betting' && (
        <View style={styles.betContainer}>
          <Text style={styles.betTitle}>Apuesta: {bet} coins</Text>
          <View style={styles.betControls}>
            <TouchableOpacity 
              style={styles.betButton}
              onPress={() => setBet(Math.max(10, bet - 10))}
            >
              <Text style={styles.betButtonText}>-10</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.betButton}
              onPress={() => setBet(Math.min(coins, bet + 10))}
            >
              <Text style={styles.betButtonText}>+10</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.playButton} onPress={placeBet}>
            <Text style={styles.playButtonText}>Jugar</Text>
          </TouchableOpacity>
        </View>
      )}

      {gameState === 'playing' && (
        <View style={styles.gameArea}>
          <Text style={styles.message}>Juego en progreso...</Text>
          <TouchableOpacity style={styles.resetButton} onPress={() => setGameState('betting')}>
            <Text style={styles.resetButtonText}>Volver</Text>
          </TouchableOpacity>
        </View>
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
  },
  betTitle: {
    color: '#FFF',
    fontSize: 18,
    marginBottom: 20,
  },
  betControls: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  betButton: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    marginHorizontal: 10,
  },
  betButtonText: {
    color: '#000',
    fontWeight: 'bold',
  },
  playButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
  },
  playButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  gameArea: {
    alignItems: 'center',
  },
  message: {
    color: '#FFF',
    fontSize: 18,
    marginBottom: 20,
  },
  resetButton: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 20,
  },
  resetButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});