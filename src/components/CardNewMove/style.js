import { StyleSheet } from 'react-native';
import { colors } from '../../themes/colors';

export const styles = StyleSheet.create({
  card: {
    width: 145,
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginRight: 12,
  },
  boxImagem: {
    height: 105,
    width: '100%',
    backgroundColor: '#EAE4D7',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badges: {
    position: 'absolute',
    top: 8,
    left: 8,
    right: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badgeCodigo: {
    backgroundColor: colors.surface,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 10,
  },
  textoCodigo: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  badgeTag: {
    backgroundColor: '#8B6F3D',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  textoTag: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.white,
  },
  info: {
    padding: 10,
  },
  titulo: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  preco: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});
