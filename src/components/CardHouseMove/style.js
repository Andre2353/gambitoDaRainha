import { StyleSheet } from 'react-native';
import { colors } from '../../themes/colors';

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
    marginBottom: 12,
    alignItems: 'center',
  },
  boxImagem: {
    width: 84,
    height: 84,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#EAE4D7',
    position: 'relative',
    marginRight: 12,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badgeCodigo: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: colors.surface,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  textoCodigo: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  conteudo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  linhaTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  titulo: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    flex: 1,
    marginRight: 6,
  },
  nota: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8B6F3D',
  },
  descricao: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  linhaBase: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  preco: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  botaoAdd: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoAdd: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    lineHeight: 18,
  },
});
