import { View, Text, TouchableOpacity, Image } from 'react-native';
import { styles } from './style';

export const CardOffer = ({ codigo, desconto, titulo, preco, descricao, imagem, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.boxImagem}>
        <Image source={imagem} style={styles.image} resizeMode="cover" />
        <View style={styles.topBadges}>
          <View style={styles.badgeCodigo}>
            <Text style={styles.textoCodigo}>{codigo}</Text>
          </View>
          <View style={styles.badgeDesconto}>
            <Text style={styles.textoDesconto}>{desconto}</Text>
          </View>
        </View>
      </View>

      <View style={styles.conteudo}>
        <View style={styles.linha}>
          <Text style={styles.titulo}>{titulo}</Text>
          <Text style={styles.preco}>{preco}</Text>
        </View>
        <View style={styles.linha}>
          <Text style={styles.descricao} numberOfLines={1}>{descricao}</Text>
          <Text style={styles.link}>Ver oferta →</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
