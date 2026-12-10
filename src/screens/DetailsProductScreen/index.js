import { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { colors } from '../../themes/colors';
import { styles } from './style';

const IMG_PADRAO = require('../../assets/images/burger_gambito.jpg');

const PONTOS_CARNE = ['Ao ponto', 'Mal passado', 'Bem passado'];

const EXTRAS = [
  { id: '1', nome: 'Bacon defumado', valor: 7 },
  { id: '2', nome: 'Queijo extra', valor: 6 },
  { id: '3', nome: 'Picles artesanal', valor: 4 },
];

export const DetailsProductScreen = ({ produto, onBack }) => {
  const [favorito, setFavorito] = useState(false);
  const [pontoSelecionado, setPontoSelecionado] = useState('Ao ponto');
  const [extrasSelecionados, setExtrasSelecionados] = useState([]);
  const [observacao, setObservacao] = useState('');
  const [quantidade, setQuantidade] = useState(1);

  const precoBase = produto?.precoValor || 44;
  const totalExtras = extrasSelecionados.reduce((acc, id) => {
    const item = EXTRAS.find((e) => e.id === id);
    return acc + (item ? item.valor : 0);
  }, 0);
  const total = (precoBase + totalExtras) * quantidade;

  const toggleExtra = (id) => {
    if (extrasSelecionados.includes(id)) {
      setExtrasSelecionados((prev) => prev.filter((item) => item !== id));
    } else if (extrasSelecionados.length < 3) {
      setExtrasSelecionados((prev) => [...prev, id]);
    }
  };

  return (
    <View style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Imagem do Produto */}
        <View style={styles.boxImagem}>
          <Image source={produto?.imagem || IMG_PADRAO} style={styles.image} resizeMode="cover" />
          <View style={styles.topActions}>
            <TouchableOpacity style={styles.circleButton} onPress={onBack} activeOpacity={0.8}>
              <Text style={styles.circleIcon}>←</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.circleButton}
              onPress={() => setFavorito((prev) => !prev)}
              activeOpacity={0.8}
            >
              <Text style={styles.circleIcon}>{favorito ? '♥' : '♡'}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.badgeCodigo}>
            <Text style={styles.textoCodigo}>{produto?.codigo || 'D4'}</Text>
          </View>
        </View>

        <View style={styles.conteudo}>
          <View style={styles.linhaTitulo}>
            <Text style={styles.titulo}>{produto?.titulo || 'Burger Gambito'}</Text>
            <Text style={styles.preco}>{produto?.preco || 'R$ 44,00'}</Text>
          </View>

          <Text style={styles.meta}>
            ★ {produto?.nota || '4.9'} • 25–35 min
          </Text>

          <Text style={styles.descricao}>
            {produto?.descricao ||
              'Blend angus na brasa, queijo meia cura, cebola roxa e molho da casa.'}
          </Text>

          <View style={styles.divider} />

          {/* Ponto da carne */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Ponto da carne</Text>
            <View style={styles.badgeObrigatorio}>
              <Text style={styles.textoObrigatorio}>Obrigatório</Text>
            </View>
          </View>

          {PONTOS_CARNE.map((ponto) => {
            const ativo = pontoSelecionado === ponto;
            return (
              <TouchableOpacity
                key={ponto}
                style={styles.optionRow}
                onPress={() => setPontoSelecionado(ponto)}
                activeOpacity={0.8}
              >
                <View style={[styles.radio, ativo && styles.radioAtivo]}>
                  {ativo ? <View style={styles.radioDot} /> : null}
                </View>
                <Text style={styles.optionTexto}>{ponto}</Text>
              </TouchableOpacity>
            );
          })}

          <View style={styles.divider} />

          {/* Movimentos extras */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Movimentos extras</Text>
            <View style={styles.badgeOpcional}>
              <Text style={styles.textoOpcional}>Opcional • Até 3</Text>
            </View>
          </View>

          {EXTRAS.map((extra) => {
            const ativo = extrasSelecionados.includes(extra.id);
            return (
              <TouchableOpacity
                key={extra.id}
                style={styles.optionRow}
                onPress={() => toggleExtra(extra.id)}
                activeOpacity={0.8}
              >
                <View style={styles.optionLeft}>
                  <View style={[styles.radio, ativo && styles.radioAtivo]}>
                    {ativo ? <View style={styles.radioDot} /> : null}
                  </View>
                  <Text style={styles.optionTexto}>{extra.nome}</Text>
                </View>
                <Text style={styles.extraPreco}>+ R$ {extra.valor},00</Text>
              </TouchableOpacity>
            );
          })}

          <View style={styles.divider} />

          {/* Observações */}
          <Text style={styles.obsLabel}>Observações para a cozinha</Text>
          <TextInput
            style={styles.obsInput}
            placeholder="Alguma observação para a cozinha?"
            placeholderTextColor={colors.textMuted}
            multiline
            value={observacao}
            onChangeText={setObservacao}
          />
        </View>
      </ScrollView>

      {/* Barra inferior */}
      <View style={styles.bottomBar}>
        <View style={styles.qtdBox}>
          <TouchableOpacity
            style={styles.qtdButton}
            onPress={() => setQuantidade((prev) => Math.max(1, prev - 1))}
          >
            <Text style={styles.qtdTexto}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qtdValor}>{quantidade}</Text>
          <TouchableOpacity
            style={styles.qtdButton}
            onPress={() => setQuantidade((prev) => prev + 1)}
          >
            <Text style={styles.qtdTexto}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {
            Alert.alert('Adicionado', `${quantidade}x ${produto?.titulo || 'Burger Gambito'} na sacola`);
            if (onBack) onBack();
          }}
          activeOpacity={0.85}
        >
          <Text style={styles.addTexto}>
            Adicionar • R$ {total.toFixed(2).replace('.', ',')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
