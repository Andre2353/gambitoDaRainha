import { StyleSheet } from 'react-native';
import { colors } from '../../themes/colors';

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 12,
  },
  boxImagem: {
    width: 64,
    height: 64,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#EAE4D7',
    marginRight: 12,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  info: {
    flex: 1,
    marginRight: 8,
  },
  titulo: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  detalhes: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  preco: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  qtdBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 6,
    paddingVertical: 5,
  },
  qtdButton: {
    paddingHorizontal: 8,
  },
  qtdTexto: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  qtdValor: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    marginHorizontal: 4,
  },
});
