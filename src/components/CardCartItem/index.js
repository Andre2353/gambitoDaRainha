import { View, Text, Image, TouchableOpacity } from 'react-native';
import { styles } from './style';

export const CardCartItem = ({ titulo, detalhes, preco, quantidade, imagem, onMenos, onMais }) => {
  return (
    <View style={styles.card}>
      <View style={styles.boxImagem}>
        <Image source={imagem} style={styles.image} resizeMode="cover" />
      </View>

      <View style={styles.info}>
        <Text style={styles.titulo} numberOfLines={1}>{titulo}</Text>
        <Text style={styles.detalhes} numberOfLines={1}>{detalhes}</Text>
        <Text style={styles.preco}>{preco}</Text>
      </View>

      <View style={styles.qtdBox}>
        <TouchableOpacity style={styles.qtdButton} onPress={onMenos} activeOpacity={0.7}>
          <Text style={styles.qtdTexto}>−</Text>
        </TouchableOpacity>
        <Text style={styles.qtdValor}>{quantidade}</Text>
        <TouchableOpacity style={styles.qtdButton} onPress={onMais} activeOpacity={0.7}>
          <Text style={styles.qtdTexto}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
