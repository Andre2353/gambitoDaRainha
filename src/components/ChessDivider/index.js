import { View } from 'react-native';
import { styles } from './style';

const CASAS = Array.from({ length: 24 });

export const ChessDivider = ({ style }) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.linha}>
        {CASAS.map((_, index) => (
          <View
            key={`a-${index}`}
            style={[styles.casa, index % 2 === 0 && styles.casaEscura]}
          />
        ))}
      </View>
      <View style={styles.linha}>
        {CASAS.map((_, index) => (
          <View
            key={`b-${index}`}
            style={[styles.casa, index % 2 === 1 && styles.casaEscura]}
          />
        ))}
      </View>
    </View>
  );
};
