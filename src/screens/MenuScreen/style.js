import { StyleSheet, Platform } from 'react-native';
import { colors } from '../../themes/colors';

const serifFont = Platform.OS === 'ios' ? 'Georgia' : 'serif';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    paddingHorizontal: 18,
    paddingTop: 48,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  titulo: {
    fontFamily: serifFont,
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  itensRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itensTexto: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.8,
    color: colors.textSecondary,
    marginRight: 6,
  },
  brandIcon: {
    fontSize: 15,
    color: colors.primary,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: colors.textPrimary,
    padding: 0,
  },
  searchIcon: {
    fontSize: 14,
    color: colors.textMuted,
    marginLeft: 8,
  },
  filtrosRow: {
    paddingBottom: 12,
  },
  filtroChip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
  },
  filtroChipAtivo: {
    backgroundColor: colors.tabActive,
    borderColor: colors.tabActive,
  },
  filtroTexto: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  filtroTextoAtivo: {
    color: colors.white,
  },
  abasContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: 16,
  },
  abasRow: {
    gap: 18,
  },
  abaItem: {
    paddingBottom: 10,
    marginRight: 18,
  },
  abaItemAtiva: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  abaTexto: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  abaTextoAtivo: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 4,
  },
  sectionTitle: {
    fontFamily: serifFont,
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  sectionCode: {
    fontSize: 11,
    color: colors.textMuted,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 14,
  },
  sacolaBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.primary,
    marginHorizontal: 16,
    marginBottom: 10,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 28,
  },
  sacolaTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.white,
  },
  sacolaLink: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.white,
  },
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: 10,
    paddingBottom: 16,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  bottomTab: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomIconWrapper: {
    position: 'relative',
  },
  bottomIcon: {
    fontSize: 18,
    color: colors.textMuted,
    marginBottom: 2,
  },
  bottomIconActive: {
    color: colors.primary,
  },
  bottomLabel: {
    fontSize: 11,
    color: colors.textMuted,
    fontWeight: '500',
  },
  bottomLabelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    backgroundColor: colors.primary,
    borderRadius: 9,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.white,
  },
});
