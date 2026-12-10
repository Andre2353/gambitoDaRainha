import { StyleSheet, Platform } from 'react-native';
import { colors } from '../../themes/colors';

const serifFont = Platform.OS === 'ios' ? 'Georgia' : 'serif';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: 22,
    shadowColor: '#1A1916',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  boxImagem: {
    height: 155,
    width: '100%',
    position: 'relative',
    backgroundColor: '#2B2925',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  topBadges: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badgeCodigo: {
    backgroundColor: colors.surface,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
  },
  textoCodigo: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  badgeDesconto: {
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  textoDesconto: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.white,
  },
  conteudo: {
    padding: 14,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  titulo: {
    fontFamily: serifFont,
    fontSize: 19,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  preco: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  descricao: {
    flex: 1,
    fontSize: 12,
    color: colors.textSecondary,
    marginRight: 8,
  },
  link: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
});
