import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { CardCartItem } from '../../components/CardCartItem';
import { ButtonPrimary } from '../../components/ButtonPrimary';
import { styles } from './style';

const IMG_BURGER = require('../../assets/images/burger_gambito.jpg');
const IMG_PIZZA_TORRE = require('../../assets/images/combo_abertura.jpg');

const ITENS_INICIAIS = [
  {
    id: '1',
    titulo: 'Burger Gambito',
    detalhes: 'Ao ponto, Bacon...',
    valor: 51,
    quantidade: 1,
    imagem: IMG_BURGER,
  },
  {
    id: '2',
    titulo: 'Pizza Torre',
    detalhes: 'Fermentação 48h,...',
    valor: 52,
    quantidade: 1,
    imagem: IMG_PIZZA_TORRE,
  },
];

const TAXA_ENTREGA = 7.9;

const formatarPreco = (valor) => `R$ ${valor.toFixed(2).replace('.', ',')}`;

export const CartScreen = ({ onBack, onFinishOrder }) => {
  const [itens, setItens] = useState(ITENS_INICIAIS);

  const alterarQuantidade = (id, delta) => {
    setItens((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantidade: item.quantidade + delta } : item
        )
        .filter((item) => item.quantidade > 0)
    );
  };

  const subtotal = itens.reduce((acc, item) => acc + item.valor * item.quantidade, 0);
  const desconto = subtotal * 0.1;
  const total = subtotal > 0 ? subtotal + TAXA_ENTREGA - desconto : 0;

  return (
    <View style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.8}>
              <Text style={styles.backIcon}>←</Text>
            </TouchableOpacity>
            <Text style={styles.titulo}>Sua Sacola</Text>
          </View>

          <View style={styles.badgePartida}>
            <Text style={styles.textoPartida}>PARTIDA #E4</Text>
          </View>
        </View>

        <View style={styles.dividerTop} />

        {/* Endereço */}
        <View style={styles.boxInfo}>
          <View style={styles.infoLeft}>
            <Text style={styles.pinIcon}>📍</Text>
            <View>
              <Text style={styles.enderecoTitulo}>Rua Augusta, 412 • Apto 54</Text>
              <Text style={styles.enderecoSub}>Previsão 30–40 min</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => Alert.alert('Endereço', 'Alterar endereço de entrega')}>
            <Text style={styles.linkAcao}>Alterar</Text>
          </TouchableOpacity>
        </View>

        {/* Lista de Itens */}
        {itens.map((item) => (
          <CardCartItem
            key={item.id}
            titulo={item.titulo}
            detalhes={item.detalhes}
            preco={formatarPreco(item.valor * item.quantidade)}
            quantidade={item.quantidade}
            imagem={item.imagem}
            onMenos={() => alterarQuantidade(item.id, -1)}
            onMais={() => alterarQuantidade(item.id, 1)}
          />
        ))}

        {/* Cupom */}
        <View style={styles.boxCupom}>
          <Text style={styles.textoCupom}>
            Cupom ABERTURA10 aplicado • - {formatarPreco(desconto)}
          </Text>
          <Text style={styles.checkIcon}>✓</Text>
        </View>

        {/* Súmula da Partida */}
        <View style={styles.boxSumula}>
          <Text style={styles.sumulaTitulo}>SÚMULA DA PARTIDA</Text>

          <View style={styles.linhaResumo}>
            <Text style={styles.labelResumo}>Subtotal</Text>
            <Text style={styles.valorResumo}>{formatarPreco(subtotal)}</Text>
          </View>

          <View style={styles.linhaResumo}>
            <Text style={styles.labelResumo}>Taxa de entrega</Text>
            <Text style={styles.valorResumo}>{formatarPreco(subtotal > 0 ? TAXA_ENTREGA : 0)}</Text>
          </View>

          <View style={styles.linhaResumo}>
            <Text style={styles.labelResumo}>Desconto</Text>
            <Text style={styles.valorDesconto}>- {formatarPreco(desconto)}</Text>
          </View>

          <View style={styles.dividerSumula} />

          <View style={styles.linhaTotal}>
            <Text style={styles.labelTotal}>Total</Text>
            <Text style={styles.valorTotal}>{formatarPreco(total)}</Text>
          </View>
        </View>

        {/* Pagamento */}
        <View style={styles.boxInfo}>
          <View style={styles.infoLeft}>
            <Text style={styles.payIcon}>💳</Text>
            <Text style={styles.pagamentoTexto}>Pagamento • Pix na entrega</Text>
          </View>
          <TouchableOpacity onPress={() => Alert.alert('Pagamento', 'Trocar forma de pagamento')}>
            <Text style={styles.linkAcao}>Trocar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Rodapé */}
      <View style={styles.bottomBar}>
        <ButtonPrimary
          titulo={`Fechar Jogada • ${formatarPreco(total)}`}
          onPress={() => {
            if (onFinishOrder) {
              onFinishOrder();
            } else {
              Alert.alert('Pedido confirmado', `Total: ${formatarPreco(total)}`);
            }
          }}
        />
      </View>
    </View>
  );
};
