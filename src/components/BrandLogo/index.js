import { View, Text } from 'react-native';
import { styles } from './style';

export const BrandLogo = ({ tamanho = 'pequeno', mostrarSubtitulo = false }) => {
  const grande = tamanho === 'grande';

  return (
    <View style={styles.container}>
      <View style={[styles.emblema, grande && styles.emblemaGrande]}>
        <View style={styles.bordaInterna}>
          <Text style={[styles.peca, grande && styles.pecaGrande]}>♛</Text>
        </View>
        <View style={styles.pontoOuro} />
      </View>

      <View>
        <Text style={[styles.nome, grande && styles.nomeGrande]}>GAMBITO</Text>
        {mostrarSubtitulo ? (
          <Text style={styles.subtitulo}>COZINHA & TABULEIRO</Text>
        ) : null}
      </View>
    </View>
  );
};
