import { TouchableOpacity, Text, View } from 'react-native';
import { styles } from './style';

export const ButtonOutline = ({ titulo, icone, onPress, style }) => {
  return (
    <TouchableOpacity style={[styles.botao, style]} onPress={onPress} activeOpacity={0.8}>
      {icone ? <View style={styles.boxIcone}>{icone}</View> : null}
      <Text style={styles.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
};
