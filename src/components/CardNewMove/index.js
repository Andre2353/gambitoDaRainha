import { View, Text, TouchableOpacity, Image } from 'react-native';
import { styles } from './style';

export const CardNewMove = ({ codigo, tag, titulo, preco, imagem, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.boxImagem}>
        <Image source={imagem} style={styles.image} resizeMode="cover" />
        <View style={styles.badges}>
          <View style={styles.badgeCodigo}>
            <Text style={styles.textoCodigo}>{codigo}</Text>
          </View>
          {tag ? (
            <View style={styles.badgeTag}>
              <Text style={styles.textoTag}>{tag}</Text>
            </View>
          ) : null}
        </View>
      </View>
      <View style={styles.info}>
        <Text style={styles.titulo} numberOfLines={1}>{titulo}</Text>
        <Text style={styles.preco}>{preco}</Text>
      </View>
    </TouchableOpacity>
  );
};
