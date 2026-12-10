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
import { BrandLogo } from '../../components/BrandLogo';
import { ChessDivider } from '../../components/ChessDivider';
import { colors } from '../../themes/colors';
import { styles } from './style';

const IMG_COMBO = require('../../assets/images/combo_abertura.jpg');
const IMG_PIZZA_DAMA = require('../../assets/images/pizza_dama.jpg');
const IMG_BURGER = require('../../assets/images/burger_gambito.jpg');
const IMG_TIRAMISU = require('../../assets/images/tiramisu.jpg');
const IMG_FOCACCIA = require('../../assets/images/focaccia.jpg');

const CATEGORIES = ['Todos', 'Aberturas', 'Na Brasa', 'Pizzas'];

const NEW_MOVES = [
  { id: '1', code: 'F6', tag: 'Novo', title: 'Pizza Dama', price: 'R$ 58,00', precoValor: 58, categoria: 'Pizzas', imagem: IMG_PIZZA_DAMA },
  { id: '2', code: 'G1', tag: 'Novo', title: 'Tiramisù', price: 'R$ 32,00', precoValor: 32, categoria: 'Aberturas', imagem: IMG_TIRAMISU },
  { id: '3', code: 'A3', tag: 'Novo', title: 'Focaccia', price: 'R$ 28,00', precoValor: 28, categoria: 'Aberturas', imagem: IMG_FOCACCIA },
];

const HOUSE_MOVES = [
  {
    id: '1',
    code: 'D4',
    title: 'Burger Gambito',
    rating: '4.9',
    description: 'Blend angus na brasa, meia cura e...',
    price: 'R$ 44,00',
    precoValor: 44,
    categoria: 'Na Brasa',
    imagem: IMG_BURGER,
  },
  {
    id: '2',
    code: 'C5',
    title: 'Pizza Torre',
    rating: '4.9',
    description: 'Fermentação 48h, mozzarella de...',
    price: 'R$ 52,00',
    precoValor: 52,
    categoria: 'Pizzas',
    imagem: IMG_COMBO,
  },
  {
    id: '3',
    code: 'A2',
    title: 'Focaccia Alecrim',
    rating: '4.8',
    description: 'Fermentação longa, azeite e flor de sal...',
    price: 'R$ 28,00',
    precoValor: 28,
    categoria: 'Aberturas',
    imagem: IMG_FOCACCIA,
  },
];

export const HomeScreen = ({ onNavigateMenu, onNavigateCart, onNavigateOrders, onNavigateProfile, onOpenDetails }) => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('Início');
  const [bagCount, setBagCount] = useState(2);

  const termo = search.trim().toLowerCase();

  const filtrarItem = (item) => {
    const bateCategoria = selectedCategory === 'Todos' || item.categoria === selectedCategory;
    const bateBusca =
      !termo ||
      item.title.toLowerCase().includes(termo) ||
      (item.description && item.description.toLowerCase().includes(termo));
    return bateCategoria && bateBusca;
  };

  const mostrarOferta =
    (selectedCategory === 'Todos' || selectedCategory === 'Pizzas') &&
    (!termo || 'combo abertura pizza torre'.includes(termo));

  const lancesFiltrados = NEW_MOVES.filter(filtrarItem);
  const jogadasFiltradas = HOUSE_MOVES.filter(filtrarItem);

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
            <BrandLogo tamanho="pequeno" />
            <TouchableOpacity
              style={styles.avatar}
              onPress={onNavigateProfile}
              activeOpacity={0.8}
            >
              <Text style={styles.avatarText}>LM</Text>
            </TouchableOpacity>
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

        <ChessDivider />

        {/* Featured Offer */}
        {mostrarOferta ? (
          <CardOffer
            codigo="E4"
            desconto="20% OFF"
            titulo="Combo Abertura"
            preco="R$ 89,00"
            descricao="Pizza Torre + 2 tônicas de alecrim."
            imagem={IMG_COMBO}
            onPress={() =>
              onOpenDetails
                ? onOpenDetails({
                    codigo: 'E4',
                    titulo: 'Combo Abertura',
                    nota: '4.9',
                    descricao: 'Pizza Torre + 2 tônicas de alecrim.',
                    preco: 'R$ 89,00',
                    precoValor: 89,
                    imagem: IMG_COMBO,
                  })
                : Alert.alert('Combo Abertura', 'Detalhes da oferta')
            }
          />
        ) : null}

        {/* Lances Novos */}
        {lancesFiltrados.length > 0 ? (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Lances Novos</Text>
              <Text style={styles.sectionTag}>TEMPORADA</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.newMovesRow}
            >
              {lancesFiltrados.map((item) => (
                <CardNewMove
                  key={item.id}
                  codigo={item.code}
                  tag={item.tag}
                  titulo={item.title}
                  preco={item.price}
                  imagem={item.imagem}
                  onPress={() =>
                    onOpenDetails
                      ? onOpenDetails({
                          codigo: item.code,
                          titulo: item.title,
                          nota: '4.9',
                          descricao: 'Novidade da temporada preparada na casa.',
                          preco: item.price,
                          precoValor: item.precoValor,
                          imagem: item.imagem,
                        })
                      : Alert.alert(item.title, item.price)
                  }
                />
              ))}
            </ScrollView>
          </>
        ) : null}

        {/* Jogadas da Casa */}
        {jogadasFiltradas.length > 0 ? (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Jogadas da Casa</Text>
              <TouchableOpacity onPress={() => setSelectedCategory('Todos')}>
                <Text style={styles.sectionLink}>Mais pedidos</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.houseMovesList}>
              {jogadasFiltradas.map((item) => (
                <CardHouseMove
                  key={item.id}
                  codigo={item.code}
                  titulo={item.title}
                  nota={item.rating}
                  descricao={item.description}
                  preco={item.price}
                  imagem={item.imagem}
                  onAdd={() => setBagCount((prev) => prev + 1)}
                  onPress={() =>
                    onOpenDetails
                      ? onOpenDetails({
                          codigo: item.code,
                          titulo: item.title,
                          nota: item.rating,
                          descricao: item.description,
                          preco: item.price,
                          precoValor: item.precoValor,
                          imagem: item.imagem,
                        })
                      : Alert.alert(item.title, item.description)
                  }
                />
              ))}
            </View>
          </>
        ) : null}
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
                } else if (tab.label === 'Pedidos' && onNavigateOrders) {
                  onNavigateOrders();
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
