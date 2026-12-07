import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { CardOffer } from '../../components/CardOffer';
import { CardNewMove } from '../../components/CardNewMove';
import { CardHouseMove } from '../../components/CardHouseMove';
import { colors } from '../../themes/colors';
import { styles } from './style';

const CATEGORIES = ['Todos', 'Aberturas', 'Na Brasa', 'Pizzas'];

const NEW_MOVES = [
  { id: '1', code: 'F6', tag: 'Novo', title: 'Pizza Dama', price: 'R$ 58,00' },
  { id: '2', code: 'G1', tag: 'Novo', title: 'Tiramisù', price: 'R$ 32,00' },
  { id: '3', code: 'A3', tag: 'Novo', title: 'Focaccia', price: 'R$ 28,00' },
];

const HOUSE_MOVES = [
  {
    id: '1',
    code: 'D4',
    title: 'Burger Gambito',
    rating: '4.9',
    description: 'Blend angus na brasa, meia cura e...',
    price: 'R$ 44,00',
  },
  {
    id: '2',
    code: 'C5',
    title: 'Pizza Torre',
    rating: '4.9',
    description: 'Fermentação 48h, mozzarella de...',
    price: 'R$ 52,00',
  },
];

export const HomeScreen = ({ onNavigateMenu, onNavigateCart, onOpenDetails }) => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('Início');
  const [bagCount, setBagCount] = useState(2);

  return (
    <View style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.locationRow}
            onPress={() => Alert.alert('Endereço', 'Selecionar endereço de entrega')}
          >
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.locationText}>Entregar em • Rua ... ⌄</Text>
          </TouchableOpacity>

          <View style={styles.brandGroup}>
            <Text style={styles.brandTitle}>GAMBITO</Text>
            <Text style={styles.brandIcon}>♖</Text>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>LM</Text>
            </View>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar no cardápio..."
            placeholderTextColor={colors.textMuted}
            value={search}
            onChangeText={setSearch}
          />
          <Text style={styles.searchIcon}>🔍</Text>
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <TouchableOpacity
                key={category}
                style={[styles.categoryChip, isActive && styles.categoryChipActive]}
                onPress={() => setSelectedCategory(category)}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.categoryText,
                    isActive && styles.categoryTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.divider} />

        {/* Featured Offer */}
        <CardOffer
          codigo="E4"
          desconto="20% OFF"
          titulo="Combo Abertura"
          preco="R$ 89,00"
          descricao="Pizza Torre + 2 tônicas de alecrim."
          onPress={() => Alert.alert('Combo Abertura', 'Detalhes da oferta')}
        />

        {/* Lances Novos */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Lances Novos</Text>
          <Text style={styles.sectionTag}>TEMPORADA</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.newMovesRow}
        >
          {NEW_MOVES.map((item) => (
            <CardNewMove
              key={item.id}
              codigo={item.code}
              tag={item.tag}
              titulo={item.title}
              preco={item.price}
              onPress={() => Alert.alert(item.title, item.price)}
            />
          ))}
        </ScrollView>

        {/* Jogadas da Casa */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Jogadas da Casa</Text>
          <TouchableOpacity onPress={() => Alert.alert('Mais pedidos', 'Ver todos')}>
            <Text style={styles.sectionLink}>Mais pedidos</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.houseMovesList}>
          {HOUSE_MOVES.map((item) => (
            <CardHouseMove
              key={item.id}
              codigo={item.code}
              titulo={item.title}
              nota={item.rating}
              descricao={item.description}
              preco={item.price}
              onAdd={() => setBagCount((prev) => prev + 1)}
              onPress={() =>
                onOpenDetails
                  ? onOpenDetails({
                      codigo: item.code,
                      titulo: item.title,
                      nota: item.rating,
                      descricao: item.description,
                      preco: item.price,
                    })
                  : Alert.alert(item.title, item.description)
              }
            />
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomBar}>
        {[
          { label: 'Início', icon: '⌂' },
          { label: 'Cardápio', icon: '📖' },
          { label: 'Sacola', icon: '🛍', badge: bagCount },
          { label: 'Pedidos', icon: '📄' },
        ].map((tab) => {
          const isActive = activeTab === tab.label;
          return (
            <TouchableOpacity
              key={tab.label}
              style={styles.bottomTab}
              onPress={() => {
                if (tab.label === 'Cardápio' && onNavigateMenu) {
                  onNavigateMenu();
                } else if (tab.label === 'Sacola' && onNavigateCart) {
                  onNavigateCart();
                } else {
                  setActiveTab(tab.label);
                }
              }}
              activeOpacity={0.8}
            >
              <View style={styles.bottomIconWrapper}>
                <Text
                  style={[
                    styles.bottomIcon,
                    isActive && styles.bottomIconActive,
                  ]}
                >
                  {tab.icon}
                </Text>
                {tab.badge ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{tab.badge}</Text>
                  </View>
                ) : null}
              </View>
              <Text
                style={[
                  styles.bottomLabel,
                  isActive && styles.bottomLabelActive,
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};
