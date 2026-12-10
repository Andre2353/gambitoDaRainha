import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { styles } from './style';

const OPCOES_PERFIL = [
  { id: '1', icone: '📍', titulo: 'Endereços salvos', subtitulo: 'Rua Augusta, 412 • Apto 54' },
  { id: '2', icone: '💳', titulo: 'Formas de pagamento', subtitulo: 'Pix na entrega • Cartão final 4821' },
  { id: '3', icone: '♡', titulo: 'Pratos favoritos', subtitulo: 'Burger Gambito, Pizza Torre' },
  { id: '4', icone: '🎟', titulo: 'Cupons disponíveis', subtitulo: 'ABERTURA10 • 10% OFF ativo' },
  { id: '5', icone: '🔔', titulo: 'Notificações', subtitulo: 'Status do pedido e novidades' },
];

export const ProfileScreen = ({ onBack, onLogout }) => {
  return (
    <View style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.8}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.titulo}>Seu Perfil</Text>
          <View style={styles.spacer} />
        </View>

        {/* Card do Usuário */}
        <View style={styles.cardUsuario}>
          <View style={styles.avatarGrande}>
            <Text style={styles.avatarTexto}>LM</Text>
          </View>
          <View style={styles.usuarioInfo}>
            <Text style={styles.nomeUsuario}>Lucas Mendes</Text>
            <Text style={styles.emailUsuario}>lucas@email.com</Text>
          </View>
          <View style={styles.badgeNivel}>
            <Text style={styles.textoNivel}>♖ TORRE</Text>
          </View>
        </View>

        {/* Clube Gambito */}
        <View style={styles.cardClube}>
          <View style={styles.clubeTopo}>
            <Text style={styles.clubeTitulo}>Clube Gambito</Text>
            <Text style={styles.clubePontos}>640 pts</Text>
          </View>
          <Text style={styles.clubeSub}>
            Faltam 360 pontos para alcançar o nível Rainha e liberar entrega grátis.
          </Text>
          <View style={styles.barraFundo}>
            <View style={styles.barraProgresso} />
          </View>
        </View>

        {/* Menu de Opções */}
        <View style={styles.cardLista}>
          {OPCOES_PERFIL.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.opcaoRow,
                index < OPCOES_PERFIL.length - 1 && styles.opcaoBorder,
              ]}
              onPress={() => Alert.alert(item.titulo, item.subtitulo)}
              activeOpacity={0.75}
            >
              <View style={styles.opcaoLeft}>
                <Text style={styles.opcaoIcone}>{item.icone}</Text>
                <View style={styles.opcaoTextos}>
                  <Text style={styles.opcaoTitulo}>{item.titulo}</Text>
                  <Text style={styles.opcaoSub}>{item.subtitulo}</Text>
                </View>
              </View>
              <Text style={styles.seta}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Sair */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={onLogout}
          activeOpacity={0.85}
        >
          <Text style={styles.logoutTexto}>Sair da conta</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};
