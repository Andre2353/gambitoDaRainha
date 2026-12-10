import { StyleSheet, Platform } from 'react-native';
import { colors } from '../../themes/colors';

const serifFont = Platform.OS === 'ios' ? 'Georgia' : 'serif';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emblema: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: colors.primary,
    padding: 2,
    marginRight: 8,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 4,
    elevation: 3,
  },
  emblemaGrande: {
    width: 44,
    height: 44,
    borderRadius: 13,
    padding: 3,
    marginRight: 12,
  },
  bordaInterna: {
    flex: 1,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  peca: {
    fontSize: 15,
    color: colors.gold,
    lineHeight: 17,
  },
  pecaGrande: {
    fontSize: 22,
    lineHeight: 25,
  },
  pontoOuro: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.gold,
    borderWidth: 1.5,
    borderColor: colors.background,
  },
  nome: {
    fontFamily: serifFont,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 2.2,
    color: colors.textPrimary,
  },
  nomeGrande: {
    fontSize: 24,
    letterSpacing: 3,
  },
  subtitulo: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2.2,
    color: colors.gold,
    marginTop: 2,
  },
});
