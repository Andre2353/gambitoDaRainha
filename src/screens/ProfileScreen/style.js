import { StyleSheet } from 'react-native';
import { colors } from '../../themes/colors';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    paddingHorizontal: 18,
    paddingTop: 48,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 16,
    color: colors.textPrimary,
  },
  titulo: {
    fontSize: 19,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  spacer: {
    width: 36,
  },
  cardUsuario: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 14,
  },
  avatarGrande: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.tabActive,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarTexto: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.white,
  },
  usuarioInfo: {
    flex: 1,
  },
  nomeUsuario: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  emailUsuario: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  badgeNivel: {
    backgroundColor: '#E6EFEA',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  textoNivel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
    color: colors.primary,
  },
  cardClube: {
    backgroundColor: colors.primary,
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },
  clubeTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  clubeTitulo: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.white,
  },
  clubePontos: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.white,
  },
  clubeSub: {
    fontSize: 12,
    lineHeight: 17,
    color: '#D5E5DD',
    marginBottom: 12,
  },
  barraFundo: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    overflow: 'hidden',
  },
  barraProgresso: {
    width: '64%',
    height: '100%',
    borderRadius: 3,
    backgroundColor: colors.white,
  },
  cardLista: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    marginBottom: 20,
  },
  opcaoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  opcaoBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  opcaoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  opcaoIcone: {
    fontSize: 17,
    width: 28,
    textAlign: 'center',
    marginRight: 10,
  },
  opcaoTextos: {
    flex: 1,
  },
  opcaoTitulo: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  opcaoSub: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  seta: {
    fontSize: 20,
    color: colors.textMuted,
    marginLeft: 8,
  },
  logoutButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: '#A33B2E',
  },
});
