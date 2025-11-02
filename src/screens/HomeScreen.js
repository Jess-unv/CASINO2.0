import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, TextInput, Dimensions, StatusBar, Platform, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCoins } from '../context/CoinsContext';

const { width } = Dimensions.get('window');

// Cargar todas las imágenes estáticamente fuera del componente
const GAME_IMAGES = {
  blackjack: require('../assets/blackjack.jpg'),
  roulette: require('../assets/roulette.jpg'),
  poker: require('../assets/poker.jpg'),
  baccarat: require('../assets/baccarat.jpg'),
  craps: require('../assets/craps.jpg'),
  americanroulette: require('../assets/americanroulette.jpg'),
  classicslots: require('../assets/classicslots.jpg'),
  fruitslots: require('../assets/fruitslots.jpg'),
  diamondslots: require('../assets/diamondslots.jpg'),
  luckyseven: require('../assets/luckyseven.jpg'),
  animalslots: require('../assets/animalslots.jpg'),
  war: require('../assets/war.jpg'),
  reddog: require('../assets/reddog.jpg'),
  sicbo: require('../assets/sicbo.jpg'),
  diceroll: require('../assets/diceroll.jpg'),
  moneywhell: require('../assets/moneywhell.jpg'),
  bigsix: require('../assets/bigsix.jpg'),
  bingo: require('../assets/bingo.jpg'),
  keno: require('../assets/keno.jpg'),
  wheelfortune: require('../assets/wheel of fortune.jpg'),
  lottery: require('../assets/lottery.jpg'),
  scratchcards: require('../assets/scratchcards.jpg'),
  videopoker: require('../assets/videopoker.jpg'),
  caribbanstud: require('../assets/caribbanstud.jpg'),
  threecardpoker: require('../assets/threecardpoker.jpg'),
  pajgow: require('../assets/paigow.jpg'),
  default: require('../assets/juego1.jpg')
};

export default function HomeScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const { manekiCoins, addCoins, subtractCoins, canAfford, getDailyBonus } = useCoins();

  // Función optimizada para obtener imágenes
  const getGameImage = (imageKey) => {
    return GAME_IMAGES[imageKey] || GAME_IMAGES.default;
  };

  // Todos los juegos con referencias optimizadas
  const featuredGames = useMemo(() => [
    { id: 1, name: 'BLACKJACK', image: GAME_IMAGES.blackjack, screen: 'Blackjack', category: 'cards', color: '#8B0000', popular: true, minBet: 100 },
    { id: 2, name: 'RULETA EUROPEA', image: GAME_IMAGES.roulette, screen: 'Roulette', category: 'roulette', color: '#8B0000', popular: true, minBet: 50 },
    { id: 3, name: 'POKER TEXAS', image: GAME_IMAGES.poker, screen: 'Poker', category: 'cards', color: '#8B0000', popular: true, minBet: 200 },
    { id: 4, name: 'BACCARAT', image: GAME_IMAGES.baccarat, screen: 'Baccarat', category: 'cards', color: '#8B0000', popular: true, minBet: 100 },
    { id: 5, name: 'CRAPS', image: GAME_IMAGES.craps, screen: 'Craps', category: 'dice', color: '#8B0000', popular: true, minBet: 50 },
    { id: 6, name: 'RULETA AMERICANA', image: GAME_IMAGES.americanroulette, screen: 'AmericanRoulette', category: 'roulette', color: '#8B0000', popular: true, minBet: 50 },
    { id: 7, name: 'TRAGAPERRAS CLÁSICA', image: GAME_IMAGES.classicslots, screen: 'ClassicSlots', category: 'slots', color: '#8B0000', minBet: 10 },
    { id: 8, name: 'FRUIT SLOTS', image: GAME_IMAGES.fruitslots, screen: 'FruitSlots', category: 'slots', color: '#8B0000', minBet: 10 },
    { id: 9, name: 'DIAMOND SLOTS', image: GAME_IMAGES.diamondslots, screen: 'DiamondSlots', category: 'slots', color: '#8B0000', minBet: 25 },
    { id: 10, name: 'LUCKY 7 SLOTS', image: GAME_IMAGES.luckyseven, screen: 'LuckySevenSlots', category: 'slots', color: '#8B0000', minBet: 15 },
    { id: 11, name: 'SAFARI SLOTS', image: GAME_IMAGES.animalslots, screen: 'AnimalSlots', category: 'slots', color: '#8B0000', minBet: 20 },
    { id: 12, name: 'WAR CARD GAME', image: GAME_IMAGES.war, screen: 'War', category: 'cards', color: '#8B0000', minBet: 25 },
    { id: 13, name: 'RED DOG', image: GAME_IMAGES.reddog, screen: 'RedDog', category: 'cards', color: '#8B0000', minBet: 50 },
    { id: 14, name: 'SIC BO', image: GAME_IMAGES.sicbo, screen: 'SicBo', category: 'dice', color: '#8B0000', minBet: 25 },
    { id: 15, name: 'DICE ROLL', image: GAME_IMAGES.diceroll, screen: 'DiceRoll', category: 'dice', color: '#8B0000', minBet: 10 },
    { id: 16, name: 'MONEY WHEEL', image: GAME_IMAGES.moneywhell, screen: 'MoneyWheel', category: 'wheels', color: '#8B0000', minBet: 25 },
    { id: 17, name: 'BIG SIX WHEEL', image: GAME_IMAGES.bigsix, screen: 'BigSix', category: 'wheels', color: '#8B0000', minBet: 25 },
    { id: 18, name: 'BINGO', image: GAME_IMAGES.bingo, screen: 'Bingo', category: 'table', color: '#8B0000', minBet: 20 },
    { id: 19, name: 'KENO', image: GAME_IMAGES.keno, screen: 'Keno', category: 'table', color: '#8B0000', minBet: 5 },
    { id: 20, name: 'WHEEL OF FORTUNE', image: GAME_IMAGES.wheelfortune, screen: 'WheelOfFortune', category: 'table', color: '#8B0000', minBet: 50 },
    { id: 21, name: 'LOTTERY', image: GAME_IMAGES.lottery, screen: 'Lottery', category: 'table', color: '#8B0000', minBet: 10 },
    { id: 22, name: 'SCRATCH CARDS', image: GAME_IMAGES.scratchcards, screen: 'ScratchCards', category: 'table', color: '#8B0000', minBet: 15 },
    { id: 23, name: 'VIDEO POKER', image: GAME_IMAGES.videopoker, screen: 'VideoPoker', category: 'specialty', color: '#8B0000', minBet: 25 },
    { id: 24, name: 'CARIBBEAN STUD', image: GAME_IMAGES.caribbanstud, screen: 'CaribbeanStud', category: 'specialty', color: '#8B0000', minBet: 100 },
    { id: 25, name: 'THREE CARD POKER', image: GAME_IMAGES.threecardpoker, screen: 'ThreeCardPoker', category: 'specialty', color: '#8B0000', minBet: 50 },
    { id: 26, name: 'PAI GOW POKER', image: GAME_IMAGES.pajgow, screen: 'PaiGow', category: 'specialty', color: '#8B0000', minBet: 50 }
  ], []);

  // Filtrar juegos basado en la búsqueda
  const filteredGames = useMemo(() => {
    if (!searchQuery.trim()) {
      return featuredGames;
    }
    const query = searchQuery.toLowerCase().trim();
    return featuredGames.filter(game => 
      game.name.toLowerCase().includes(query) || 
      game.category.toLowerCase().includes(query)
    );
  }, [searchQuery, featuredGames]);

  const popularGames = filteredGames.filter(game => game.popular);
  const slotGames = filteredGames.filter(game => game.category === 'slots');
  const cardGames = filteredGames.filter(game => game.category === 'cards');
  const diceGames = filteredGames.filter(game => game.category === 'dice');
  const tableGames = filteredGames.filter(game => game.category === 'table');
  const wheelGames = filteredGames.filter(game => game.category === 'wheels');
  const specialtyGames = filteredGames.filter(game => game.category === 'specialty');

  const handleGamePress = (game) => {
    // Verificar si el usuario tiene suficientes fichas para la apuesta mínima
    if (!canAfford(game.minBet)) {
      Alert.alert(
        'Fondos Insuficientes',
        `Necesitas al menos ${game.minBet} Maneki Coins para jugar a ${game.name}.`,
        [
          { text: 'OK', style: 'cancel' },
          { 
            text: 'Recargar Fichas', 
            onPress: () => navigation.navigate('Transferir')
          }
        ]
      );
      return;
    }

    // Navegar al juego
    if (game.category === 'slots') {
      navigation.navigate('Tragamonedas', { screen: 'SlotsMain' });
      setTimeout(() => {
        navigation.navigate('Tragamonedas', { 
          screen: game.screen,
          params: { availableCoins: manekiCoins }
        });
      }, 100);
    } else {
      navigation.navigate('Juegos', { screen: 'GamesMain' });
      setTimeout(() => {
        navigation.navigate('Juegos', { 
          screen: game.screen,
          params: { availableCoins: manekiCoins }
        });
      }, 100);
    }
  };

  const navigateToCategory = (category) => {
    if (category === 'Tragamonedas') {
      navigation.navigate('Tragamonedas', { screen: 'SlotsMain' });
    } else {
      navigation.navigate('Juegos', { screen: 'GamesMain' });
    }
  };

  const handleDailyBonus = () => {
    const newBalance = getDailyBonus();
    Alert.alert(
      '¡Bono Diario!',
      `Has recibido 1,000 Maneki Coins. Tu nuevo saldo es: ${newBalance.toLocaleString()} MC`,
      [{ text: '¡Gracias!' }]
    );
  };

  const handleQuickDeposit = (amount) => {
    addCoins(amount, 'Recarga rápida desde Home');
    Alert.alert(
      'Recarga Exitosa',
      `Has agregado ${amount.toLocaleString()} Maneki Coins a tu cuenta`
    );
  };

  // Componente GameCard optimizado con React.memo
  const GameCard = React.memo(({ game, size = 'medium' }) => (
    <TouchableOpacity 
      style={[
        styles.gameCard,
        size === 'large' && styles.gameCardLarge,
        { backgroundColor: game.color }
      ]} 
      onPress={() => handleGamePress(game)}
    >
      <Image 
        source={game.image} 
        style={[
          styles.gameImage,
          size === 'large' && styles.gameImageLarge
        ]} 
        resizeMode="cover" 
      />
      <View style={styles.gameOverlay}>
        <View style={styles.gameInfo}>
          <Text style={[
            styles.gameName,
            size === 'large' && styles.gameNameLarge
          ]}>
            {game.name}
          </Text>
          <View style={styles.playButton}>
            <Text style={styles.playButtonText}>JUGAR</Text>
            <Ionicons name="play" size={16} color="#000" />
          </View>
        </View>
        <View style={styles.minBetBadge}>
          <Text style={styles.minBetText}>Mín: {game.minBet} MC</Text>
        </View>
      </View>
      {game.popular && (
        <View style={styles.popularBadge}>
          <Text style={styles.popularText}>🔥 POPULAR</Text>
        </View>
      )}
    </TouchableOpacity>
  ));

  const renderGameSection = (title, games, showSeeAll = true, category = null) => {
    if (games.length === 0) return null;
    
    return (
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{title}</Text>
          {showSeeAll && (
            <TouchableOpacity onPress={() => navigateToCategory(category || 'Juegos')}>
              <Text style={styles.seeAllText}>VER TODOS</Text>
            </TouchableOpacity>
          )}
        </View>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.horizontalScroll}
        >
          {games.map((game) => (
            <GameCard key={game.id} game={game} size="large" />
          ))}
        </ScrollView>
      </View>
    );
  };

  // Formatear número con separadores de miles
  const formatCoins = (coins) => {
    return coins.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Componente para recargar fichas rápidamente
  const QuickCoinButtons = () => (
    <View style={styles.quickCoinContainer}>
      <Text style={styles.quickCoinTitle}>RECARGAR RÁPIDO</Text>
      <View style={styles.quickCoinButtons}>
        <TouchableOpacity 
          style={styles.coinButton}
          onPress={() => handleQuickDeposit(1000)}
        >
          <Text style={styles.coinButtonText}>+1,000</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.coinButton}
          onPress={() => handleQuickDeposit(5000)}
        >
          <Text style={styles.coinButtonText}>+5,000</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.coinButton}
          onPress={() => handleQuickDeposit(10000)}
        >
          <Text style={styles.coinButtonText}>+10,000</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      {/* Header Premium */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.titleGlow}>
            <Text style={styles.japaneseTitle}>招きカジノ</Text>
          </View>
          <View style={styles.subtitleGlow}>
            <Text style={styles.englishTitle}>MANEKI CASINO</Text>
          </View>
        </View>
        
        <View style={styles.profileSection}>
          {/* Contador de Maneki Coins mejorado */}
          <View style={styles.coinsContainer}>
            <View style={styles.coinsGlow}>
              <View style={styles.coinsCard}>
                <Ionicons name="diamond" size={20} color="#FFD700" />
                <Text style={styles.coinsText}>{formatCoins(manekiCoins)}</Text>
                <Text style={styles.coinsLabel}>MC</Text>
                <TouchableOpacity 
                  style={styles.addCoinsButton}
                  onPress={() => navigation.navigate('Transferir')}
                >
                  <Ionicons name="add-circle" size={16} color="#FFD700" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Botón de perfil */}
          <TouchableOpacity 
            style={styles.profileButton} 
            onPress={() => navigation.navigate('Profile')}
          >
            <Ionicons name="person-circle" size={42} color="#FFD700" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Contenido principal */}
      <ScrollView 
        style={styles.scrollContainer} 
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
      >
        
        {/* Hero Section actualizada */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>BIENVENIDO AL CASINO</Text>
          <Text style={styles.heroSubtitle}>
            {featuredGames.length} juegos exclusivos te esperan
          </Text>
          <View style={styles.balanceInfo}>
            <Text style={styles.balanceText}>Saldo disponible:</Text>
            <Text style={styles.balanceAmount}>{formatCoins(manekiCoins)} MC</Text>
          </View>
          <TouchableOpacity 
            style={styles.dailyBonusButton}
            onPress={handleDailyBonus}
          >
            <Ionicons name="gift" size={20} color="#000" />
            <Text style={styles.dailyBonusText}>BONO DIARIO</Text>
          </TouchableOpacity>
        </View>

        {/* Botones de recarga rápida */}
        <QuickCoinButtons />

        {/* Barra de búsqueda funcional */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={24} color="#FF6B6B" style={styles.searchIcon} />
          <TextInput
            placeholder="Buscar juegos..."
            placeholderTextColor="#999"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#FF6B6B" />
            </TouchableOpacity>
          )}
        </View>

        {/* Mostrar resultados de búsqueda o secciones normales */}
        {searchQuery.trim() ? (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                🔍 RESULTADOS DE BÚSQUEDA ({filteredGames.length})
              </Text>
            </View>
            {filteredGames.length === 0 ? (
              <View style={styles.noResults}>
                <Ionicons name="search-outline" size={50} color="#666" />
                <Text style={styles.noResultsText}>No se encontraron juegos</Text>
                <Text style={styles.noResultsSubtext}>
                  Intenta con otros términos de búsqueda
                </Text>
              </View>
            ) : (
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false} 
                style={styles.horizontalScroll}
                removeClippedSubviews={true}
              >
                {filteredGames.map((game) => (
                  <GameCard key={game.id} game={game} size="large" />
                ))}
              </ScrollView>
            )}
          </View>
        ) : (
          <>
            {/* Juegos Populares */}
            {renderGameSection('🎯 JUEGOS POPULARES', popularGames, true, 'Juegos')}
            
            {/* Juegos de Cartas */}
            {renderGameSection('♠️ JUEGOS DE CARTAS', cardGames, true, 'Juegos')}
            
            {/* Tragamonedas */}
            {renderGameSection('🎰 TRAGAMONEDAS', slotGames, true, 'Tragamonedas')}
            
            {/* Juegos de Dados */}
            {renderGameSection('🎲 JUEGOS DE DADOS', diceGames, true, 'Juegos')}
            
            {/* Juegos de Ruedas */}
            {renderGameSection('🎡 JUEGOS DE RUEDAS', wheelGames, true, 'Juegos')}
            
            {/* Juegos de Mesa */}
            {renderGameSection('🎪 JUEGOS DE MESA', tableGames, true, 'Juegos')}
            
            {/* Juegos Especiales */}
            {renderGameSection('🌟 JUEGOS ESPECIALES', specialtyGames, true, 'Juegos')}

            {/* Categorías Rápidas */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>⚡ CATEGORÍAS</Text>
              </View>
              <View style={styles.categoriesGrid}>
                <TouchableOpacity 
                  style={[styles.categoryCard, { backgroundColor: '#8B0000' }]}
                  onPress={() => navigateToCategory('Juegos')}
                >
                  <Ionicons name="game-controller" size={32} color="#FFD700" />
                  <Text style={styles.categoryText}>TODOS LOS JUEGOS</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.categoryCard, { backgroundColor: '#8B0000' }]}
                  onPress={() => navigateToCategory('Tragamonedas')}
                >
                  <Ionicons name="dice" size={32} color="#FFD700" />
                  <Text style={styles.categoryText}>TRAGAMONEDAS</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.categoryCard, { backgroundColor: '#8B0000' }]}
                  onPress={() => navigateToCategory('Juegos')}
                >
                  <Ionicons name="card" size={32} color="#FFD700" />
                  <Text style={styles.categoryText}>JUEGOS DE CARTAS</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.categoryCard, { backgroundColor: '#8B0000' }]}
                  onPress={() => navigateToCategory('Juegos')}
                >
                  <Ionicons name="cube" size={32} color="#FFD700" />
                  <Text style={styles.categoryText}>JUEGOS DE DADOS</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Quick Stats */}
            <View style={styles.statsContainer}>
              <View style={styles.statCard}>
                <Ionicons name="trophy" size={30} color="#FFD700" />
                <Text style={styles.statNumber}>{featuredGames.length}+</Text>
                <Text style={styles.statLabel}>Juegos</Text>
              </View>
              <View style={styles.statCard}>
                <Ionicons name="people" size={30} color="#FFD700" />
                <Text style={styles.statNumber}>50K+</Text>
                <Text style={styles.statLabel}>Jugadores</Text>
              </View>
              <View style={styles.statCard}>
                <Ionicons name="star" size={30} color="#FFD700" />
                <Text style={styles.statNumber}>99%</Text>
                <Text style={styles.statLabel}>Satisfacción</Text>
              </View>
              <View style={styles.statCard}>
                <Ionicons name="shield-checkmark" size={30} color="#FFD700" />
                <Text style={styles.statNumber}>100%</Text>
                <Text style={styles.statLabel}>Seguro</Text>
              </View>
            </View>
          </>
        )}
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
    paddingHorizontal: 25,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 3,
    borderBottomColor: '#FFD700',
  },
  headerContent: {
    flex: 1,
  },
  titleGlow: {
    shadowColor: "#8B0000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
  },
  japaneseTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FF0000",
    fontFamily: Platform.OS === 'ios' ? 'Hiragino Mincho ProN' : 'serif',
    textShadowColor: "#FF6B6B",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    marginBottom: 4,
  },
  subtitleGlow: {
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 8,
  },
  englishTitle: {
    fontSize: 16,
    color: "#FFD700",
    fontWeight: "300",
    letterSpacing: 3,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  coinsContainer: {
    alignItems: 'flex-end',
  },
  coinsGlow: {
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 6,
  },
  coinsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(139, 0, 0, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFD700',
    gap: 6,
  },
  coinsText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: 'bold',
  },
  coinsLabel: {
    color: '#FFD700',
    fontSize: 10,
    fontWeight: 'bold',
    opacity: 0.8,
  },
  addCoinsButton: {
    padding: 4,
    marginLeft: 5,
  },
  profileButton: {
    padding: 5,
  },
  scrollContainer: {
    flex: 1,
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 25,
    backgroundColor: 'rgba(139, 0, 0, 0.3)',
    margin: 20,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  heroTitle: {
    color: '#FFD700',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 3,
    marginBottom: 10,
    textShadowColor: 'rgba(255, 215, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
  },
  heroSubtitle: {
    color: '#FFF',
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.9,
    letterSpacing: 1,
  },
  balanceInfo: {
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10,
  },
  balanceText: {
    color: '#FFF',
    fontSize: 14,
    opacity: 0.9,
  },
  balanceAmount: {
    color: '#FFD700',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
  },
  dailyBonusButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD700',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    gap: 8,
    marginTop: 10,
  },
  dailyBonusText: {
    color: '#000',
    fontSize: 14,
    fontWeight: 'bold',
  },
  quickCoinContainer: {
    marginHorizontal: 25,
    marginBottom: 20,
  },
  quickCoinTitle: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    letterSpacing: 1,
  },
  quickCoinButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  coinButton: {
    flex: 1,
    backgroundColor: 'rgba(139, 0, 0, 0.6)',
    paddingVertical: 8,
    paddingHorizontal: 5,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  coinButtonText: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(26, 26, 26, 0.8)',
    marginHorizontal: 25,
    marginVertical: 25,
    borderRadius: 15,
    paddingHorizontal: 20,
    height: 60,
    borderWidth: 2,
    borderColor: 'rgba(255, 107, 107, 0.6)',
    elevation: 8,
    shadowColor: '#8B0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  searchInput: {
    flex: 1,
    color: '#FFF',
    fontSize: 16,
    paddingHorizontal: 15,
    fontWeight: '500',
  },
  searchIcon: {
    marginRight: 10,
  },
  section: {
    marginBottom: 35,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#FFD700',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  seeAllText: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  horizontalScroll: {
    paddingLeft: 25,
  },
  gameCard: {
    width: width * 0.75,
    height: 220,
    borderRadius: 20,
    marginRight: 20,
    overflow: 'hidden',
    elevation: 12,
    shadowColor: '#8B0000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  gameCardLarge: {
    width: width * 0.85,
    height: 250,
  },
  gameImage: {
    width: '100%',
    height: '100%',
  },
  gameImageLarge: {
    height: '100%',
  },
  gameOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
    padding: 20,
  },
  gameInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  gameName: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
    letterSpacing: 1,
  },
  gameNameLarge: {
    fontSize: 20,
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD700',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 25,
    gap: 5,
    elevation: 5,
  },
  playButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
  },
  minBetBadge: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  minBetText: {
    color: '#FFD700',
    fontSize: 10,
    fontWeight: 'bold',
  },
  popularBadge: {
    position: 'absolute',
    top: 15,
    left: 15,
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    elevation: 5,
  },
  popularText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    gap: 15,
  },
  categoryCard: {
    width: '48%',
    height: 100,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    elevation: 8,
    shadowColor: '#8B0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  categoryText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 8,
    textAlign: 'center',
    letterSpacing: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    marginBottom: 30,
    marginTop: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(26, 26, 26, 0.8)',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.3)',
    elevation: 5,
  },
  statNumber: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 5,
  },
  statLabel: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '500',
    textAlign: 'center',
  },
  noResults: {
    alignItems: 'center',
    padding: 40,
    marginHorizontal: 25,
  },
  noResultsText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
  },
  noResultsSubtext: {
    color: '#999',
    fontSize: 14,
    textAlign: 'center',
  },
});