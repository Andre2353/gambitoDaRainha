import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
    opacity: 0.55,
    overflow: 'hidden',
    borderRadius: 2,
  },
  linha: {
    flexDirection: 'row',
  },
  casa: {
    flex: 1,
    height: 4,
    backgroundColor: 'transparent',
  },
  casaEscura: {
    backgroundColor: '#D6CEBF',
  },
});
