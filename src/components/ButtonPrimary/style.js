import { StyleSheet } from 'react-native';
import { colors } from '../../themes/colors';

export const styles = StyleSheet.create({
  botao: {
    backgroundColor: colors.primary,
    borderRadius: 28,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  texto: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '600',
  },
});
