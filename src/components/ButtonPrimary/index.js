import { TouchableOpacity, Text } from 'react-native';
import { styles } from './style';

export const ButtonPrimary = ({ titulo, onPress, style }) => {
  return (
    <TouchableOpacity style={[styles.botao, style]} onPress={onPress} activeOpacity={0.85}>
      <Text style={styles.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
};
