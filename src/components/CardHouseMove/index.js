import { View, Text, TouchableOpacity, Image } from 'react-native';
import { styles } from './style';

export const CardHouseMove = ({ codigo, titulo, nota, descricao, preco, imagem, onAdd, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.boxImagem}>
        <Image source={imagem} style={styles.image} resizeMode="cover" />
        <View style={styles.badgeCodigo}>
          <Text style={styles.textoCodigo}>{codigo}</Text>
        </View>
      </View>

      <View style={styles.conteudo}>
        <View style={styles.linhaTopo}>
          <Text style={styles.titulo} numberOfLines={1}>{titulo}</Text>
          <Text style={styles.nota}>★ {nota}</Text>
        </View>
        <Text style={styles.descricao} numberOfLines={1}>{descricao}</Text>
        <View style={styles.linhaBase}>
          <Text style={styles.preco}>{preco}</Text>
          <TouchableOpacity style={styles.botaoAdd} onPress={onAdd} activeOpacity={0.8}>
            <Text style={styles.textoAdd}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};
