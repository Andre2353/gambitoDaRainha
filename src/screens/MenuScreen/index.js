import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { CardHouseMove } from '../../components/CardHouseMove';
import { colors } from '../../themes/colors';
import { styles } from './style';

const IMG_FOCACCIA = require('../../assets/images/focaccia.jpg');
const IMG_BURGER = require('../../assets/images/burger_gambito.jpg');
const IMG_PIZZA_TORRE = require('../../assets/images/combo_abertura.jpg');
const IMG_TIRAMISU = require('../../assets/images/tiramisu.jpg');

const FILTROS = ['Vegetariano', 'Favoritos da casa', 'Até R$ 45'];

const ABAS_SECAO = [
  'Aberturas (Entradas)',
  'Meio-Jogo (Burgers & Pizzas)',
  'Finais',
];

const ABERTURAS = [
  {
    id: '1',
    codigo: 'A2',
    titulo: 'Focaccia Alecrim',
    nota: '4.8',
    descricao: 'Fermentação longa, azeite...',
    preco: 'R$ 28,00',
    precoValor: 28,
    vegetariano: true,
    favorito: true,
    imagem: IMG_FOCACCIA,
  },
];

const MEIO_JOGO = [
  {
    id: '2',
    codigo: 'D4',
    titulo: 'Burger Gambito',
    nota: '4.9',
    descricao: 'Blend angus na brasa, meia cura e...',
    preco: 'R$ 44,00',
    precoValor: 44,
    vegetariano: false,
    favorito: true,
    imagem: IMG_BURGER,
  },
  {
    id: '3',
    codigo: 'C5',
    titulo: 'Pizza Torre',
    nota: '4.9',
    descricao: 'Fermentação 48h, mozzarella de...',
    preco: 'R$ 52,00',
    precoValor: 52,
    vegetariano: true,
    favorito: true,
    imagem: IMG_PIZZA_TORRE,
  },
];

const FINAIS = [
  {
    id: '4',
    codigo: 'G1',
    titulo: 'Tiramisù da Casa',
    nota: '5.0',
    descricao: 'Mascarpone fresco, espresso da...',
    preco: 'R$ 32,00',
    precoValor: 32,
    vegetariano: true,
    favorito: true,
    imagem: IMG_TIRAMISU,
  },
];

export const MenuScreen = ({ onNavigateHome, onNavigateCart, onNavigateOrders, onOpenDetails }) => {
  const [busca, setBusca] = useState('');
  const [filtroAtivo, setFiltroAtivo] = useState('Favoritos da casa');
  const [abaAtiva, setAbaAtiva] = useState('');
  const [bagCount, setBagCount] = useState(2);

  const termo = busca.trim().toLowerCase();

  const filtrarItem = (item) => {
    const bateBusca =
      !termo ||
      item.titulo.toLowerCase().includes(termo) ||
      item.descricao.toLowerCase().includes(termo);
    const bateFiltro =
      !filtroAtivo ||
      (filtroAtivo === 'Vegetariano' && item.vegetariano) ||
      (filtroAtivo === 'Favoritos da casa' && item.favorito) ||
      (filtroAtivo === 'Até R$ 45' && item.precoValor <= 45);
    return bateBusca && bateFiltro;
  };

  const aberturasFiltradas = ABERTURAS.filter(filtrarItem);
  const meioJogoFiltrado = MEIO_JOGO.filter(filtrarItem);
  const finaisFiltrados = FINAIS.filter(filtrarItem);

  const mostrarAberturas = (!abaAtiva || abaAtiva === 'Aberturas (Entradas)') && aberturasFiltradas.length > 0;
  const mostrarMeioJogo = (!abaAtiva || abaAtiva === 'Meio-Jogo (Burgers & Pizzas)') && meioJogoFiltrado.length > 0;
  const mostrarFinais = (!abaAtiva || abaAtiva === 'Finais') && finaisFiltrados.length > 0;

  return (
    <View style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.titulo}>Cardápio</Text>
          <View style={styles.itensRow}>
            <Text style={styles.itensTexto}>14 ITENS</Text>
            <Text style={styles.brandIcon}>♖</Text>
          </View>
        </View>

        {/* Busca */}
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar pratos ou ingredientes..."
            placeholderTextColor={colors.textMuted}
            value={busca}
            onChangeText={setBusca}
          />
          <Text style={styles.searchIcon}>🔍</Text>
        </View>

        {/* Filtros */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtrosRow}
        >
          {FILTROS.map((filtro) => {
            const ativo = filtroAtivo === filtro;
            return (
              <TouchableOpacity
                key={filtro}
                style={[styles.filtroChip, ativo && styles.filtroChipAtivo]}
                onPress={() => setFiltroAtivo(ativo ? '' : filtro)}
                activeOpacity={0.85}
              >
                <Text style={[styles.filtroTexto, ativo && styles.filtroTextoAtivo]}>
                  {filtro}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Abas de Seção */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.abasContainer}
          contentContainerStyle={styles.abasRow}
        >
          {ABAS_SECAO.map((aba) => {
            const ativa = abaAtiva === aba;
            return (
              <TouchableOpacity
                key={aba}
                style={[styles.abaItem, ativa && styles.abaItemAtiva]}
                onPress={() => setAbaAtiva(ativa ? '' : aba)}
                activeOpacity={0.8}
              >
                <Text style={[styles.abaTexto, ativa && styles.abaTextoAtivo]}>
                  {aba}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* 01 · Aberturas */}
        {mostrarAberturas ? (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>01 · Aberturas (02)</Text>
              <Text style={styles.sectionCode}>A1–A5</Text>
            </View>
            {aberturasFiltradas.map((item) => (
              <CardHouseMove
                key={item.id}
                codigo={item.codigo}
                titulo={item.titulo}
                nota={item.nota}
                descricao={item.descricao}
                preco={item.preco}
                imagem={item.imagem}
                onAdd={() => setBagCount((prev) => prev + 1)}
                onPress={() =>
                  onOpenDetails ? onOpenDetails(item) : Alert.alert(item.titulo, item.descricao)
                }
              />
            ))}
            <View style={styles.divider} />
          </>
        ) : null}

        {/* 02 · Meio-Jogo */}
        {mostrarMeioJogo ? (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>02 · Meio-Jogo (03)</Text>
              <Text style={styles.sectionCode}>C4–E5</Text>
            </View>
            {meioJogoFiltrado.map((item) => (
              <CardHouseMove
                key={item.id}
                codigo={item.codigo}
                titulo={item.titulo}
                nota={item.nota}
                descricao={item.descricao}
                preco={item.preco}
                imagem={item.imagem}
                onAdd={() => setBagCount((prev) => prev + 1)}
                onPress={() =>
                  onOpenDetails ? onOpenDetails(item) : Alert.alert(item.titulo, item.descricao)
                }
              />
            ))}
          </>
        ) : null}

        {/* 03 · Finais */}
        {mostrarFinais ? (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>03 · Finais (01)</Text>
              <Text style={styles.sectionCode}>G1</Text>
            </View>
            {finaisFiltrados.map((item) => (
              <CardHouseMove
                key={item.id}
                codigo={item.codigo}
                titulo={item.titulo}
                nota={item.nota}
                descricao={item.descricao}
                preco={item.preco}
                imagem={item.imagem}
                onAdd={() => setBagCount((prev) => prev + 1)}
                onPress={() =>
                  onOpenDetails ? onOpenDetails(item) : Alert.alert(item.titulo, item.descricao)
                }
              />
            ))}
          </>
        ) : null}
      </ScrollView>

      {/* Barra flutuante da sacola */}
      <TouchableOpacity
        style={styles.sacolaBar}
        onPress={() => {
          if (onNavigateCart) {
            onNavigateCart();
          } else {
            Alert.alert('Sacola', `${bagCount} itens na sacola`);
          }
        }}
        activeOpacity={0.9}
      >
        <Text style={styles.sacolaTexto}>{bagCount} itens na sacola • R$ 96,00</Text>
        <Text style={styles.sacolaLink}>Ver sacola →</Text>
      </TouchableOpacity>

      {/* Bottom Navigation */}
      <View style={styles.bottomBar}>
        {[
          { label: 'Início', icon: '⌂' },
          { label: 'Cardápio', icon: '📖' },
          { label: 'Sacola', icon: '🛍', badge: bagCount },
          { label: 'Pedidos', icon: '📄' },
        ].map((tab) => {
          const isActive = tab.label === 'Cardápio';
          return (
            <TouchableOpacity
              key={tab.label}
              style={styles.bottomTab}
              onPress={() => {
                if (tab.label === 'Início' && onNavigateHome) {
                  onNavigateHome();
                } else if (tab.label === 'Sacola' && onNavigateCart) {
                  onNavigateCart();
                } else if (tab.label === 'Pedidos' && onNavigateOrders) {
                  onNavigateOrders();
                }
              }}
              activeOpacity={0.8}
            >
              <View style={styles.bottomIconWrapper}>
                <Text style={[styles.bottomIcon, isActive && styles.bottomIconActive]}>
                  {tab.icon}
                </Text>
                {tab.badge ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{tab.badge}</Text>
                  </View>
                ) : null}
              </View>
              <Text style={[styles.bottomLabel, isActive && styles.bottomLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};
