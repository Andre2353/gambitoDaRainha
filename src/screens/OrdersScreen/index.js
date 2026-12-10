import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { styles } from './style';

const ETAPAS = [
  { id: '1', label: 'Abertura confirmada', hora: '19:48', status: 'done' },
  { id: '2', label: 'Na brasa', hora: 'Agora', status: 'active' },
  { id: '3', label: 'A caminho', hora: '', status: 'pending' },
  { id: '4', label: 'Xeque-mate (Entregue)', hora: '', status: 'pending' },
];

const PEDIDOS_ANTERIORES = [
  {
    id: '1',
    codigo: '#GM-C318',
    data: '18 nov',
    resumo: 'Pizza Dama + Tônica Alecrim',
    preco: 'R$ 74,00',
  },
  {
    id: '2',
    codigo: '#GM-B104',
    data: '11 nov',
    resumo: 'Burger Gambito + Focaccia Alecrim',
    preco: 'R$ 72,00',
  },
];

export const OrdersScreen = ({ onNavigateHome, onNavigateMenu, onNavigateCart }) => {
  const [abaAtiva, setAbaAtiva] = useState('andamento');
  const [resumoAberto, setResumoAberto] = useState(false);

  const emAndamento = abaAtiva === 'andamento';

  return (
    <View style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.titulo}>Seus Pedidos</Text>

        {/* Seletor Em andamento / Anteriores */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tabButton, emAndamento && styles.tabButtonAtivo]}
            onPress={() => setAbaAtiva('andamento')}
            activeOpacity={0.85}
          >
            <Text style={[styles.tabTexto, emAndamento && styles.tabTextoAtivo]}>
              Em andamento
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabButton, !emAndamento && styles.tabButtonAtivo]}
            onPress={() => setAbaAtiva('anteriores')}
            activeOpacity={0.85}
          >
            <Text style={[styles.tabTexto, !emAndamento && styles.tabTextoAtivo]}>
              Anteriores
            </Text>
          </TouchableOpacity>
        </View>

        {emAndamento ? (
          <>
            {/* Card de pedido em andamento */}
            <View style={styles.cardPedido}>
              <View style={styles.pedidoTopo}>
                <Text style={styles.codigoPedido}>#GM-E402</Text>
                <View style={styles.badgeStatus}>
                  <Text style={styles.textoStatus}>Na brasa</Text>
                </View>
              </View>

              <Text style={styles.previsao}>Chega entre 20:15 e 20:25</Text>

              {/* Mapa estilizado de tabuleiro */}
              <View style={styles.mapaBox}>
                <View style={[styles.gridH, { top: '28%' }]} />
                <View style={[styles.gridH, { top: '56%' }]} />
                <View style={[styles.gridH, { top: '82%' }]} />
                <View style={[styles.gridV, { left: '18%' }]} />
                <View style={[styles.gridV, { left: '46%' }]} />
                <View style={[styles.gridV, { left: '76%' }]} />

                {/* Rota verde em degraus */}
                <View style={styles.rotaVert1} />
                <View style={styles.rotaHoriz1} />
                <View style={styles.rotaVert2} />
                <View style={styles.rotaHoriz2} />

                <View style={styles.pontoOrigem} />
                <View style={styles.pontoDestino}>
                  <Text style={styles.torreIcon}>♖</Text>
                </View>
              </View>

              {/* Linha do tempo */}
              <View style={styles.timeline}>
                {ETAPAS.map((etapa) => {
                  const done = etapa.status === 'done';
                  const active = etapa.status === 'active';
                  return (
                    <View key={etapa.id} style={styles.etapaRow}>
                      <View style={styles.etapaLeft}>
                        <View
                          style={[
                            styles.dotWrap,
                            active && styles.dotWrapAtivo,
                          ]}
                        >
                          <View
                            style={[
                              styles.dot,
                              done && styles.dotDone,
                              active && styles.dotAtivo,
                            ]}
                          />
                        </View>
                        <Text
                          style={[
                            styles.etapaTexto,
                            active && styles.etapaTextoAtivo,
                          ]}
                        >
                          {etapa.label}
                        </Text>
                      </View>
                      {etapa.hora ? (
                        <Text
                          style={[
                            styles.etapaHora,
                            active && styles.etapaHoraAtiva,
                          ]}
                        >
                          {etapa.hora}
                        </Text>
                      ) : null}
                    </View>
                  );
                })}
              </View>

              <View style={styles.divider} />

              {/* Resumo dos itens */}
              <TouchableOpacity
                style={styles.resumoToggle}
                onPress={() => setResumoAberto((prev) => !prev)}
                activeOpacity={0.75}
              >
                <Text style={styles.resumoTexto}>
                  {resumoAberto ? '▼' : '▶'} Resumo dos itens (2)
                </Text>
              </TouchableOpacity>

              {resumoAberto ? (
                <View style={styles.resumoLista}>
                  <Text style={styles.resumoItem}>1x Burger Gambito — R$ 51,00</Text>
                  <Text style={styles.resumoItem}>1x Pizza Torre — R$ 52,00</Text>
                </View>
              ) : null}

              <TouchableOpacity
                style={styles.chatButton}
                onPress={() => Alert.alert('Cozinha Gambito', 'Abrindo chat com a cozinha...')}
                activeOpacity={0.85}
              >
                <Text style={styles.chatIcon}>💬</Text>
                <Text style={styles.chatTexto}>Falar com a cozinha</Text>
              </TouchableOpacity>
            </View>

            {/* Repetir jogada */}
            <Text style={styles.secaoTitulo}>Repetir jogada</Text>
            <View style={styles.cardRepetir}>
              <View style={styles.repetirInfo}>
                <Text style={styles.repetirMeta}>
                  {PEDIDOS_ANTERIORES[0].codigo} • {PEDIDOS_ANTERIORES[0].data}
                </Text>
                <Text style={styles.repetirNome}>{PEDIDOS_ANTERIORES[0].resumo}</Text>
                <Text style={styles.repetirPreco}>{PEDIDOS_ANTERIORES[0].preco}</Text>
              </View>
              <TouchableOpacity
                style={styles.repetirButton}
                onPress={() => {
                  if (onNavigateCart) {
                    onNavigateCart();
                  } else {
                    Alert.alert('Pedido', 'Itens adicionados novamente à sacola');
                  }
                }}
                activeOpacity={0.85}
              >
                <Text style={styles.repetirButtonTexto}>Pedir novamente</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <View>
            {PEDIDOS_ANTERIORES.map((pedido) => (
              <View key={pedido.id} style={styles.cardRepetir}>
                <View style={styles.repetirInfo}>
                  <Text style={styles.repetirMeta}>
                    {pedido.codigo} • {pedido.data}
                  </Text>
                  <Text style={styles.repetirNome}>{pedido.resumo}</Text>
                  <Text style={styles.repetirPreco}>{pedido.preco}</Text>
                </View>
                <TouchableOpacity
                  style={styles.repetirButton}
                  onPress={() => {
                    if (onNavigateCart) {
                      onNavigateCart();
                    } else {
                      Alert.alert('Pedido', 'Itens adicionados novamente à sacola');
                    }
                  }}
                  activeOpacity={0.85}
                >
                  <Text style={styles.repetirButtonTexto}>Pedir novamente</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomBar}>
        {[
          { label: 'Início', icon: '⌂' },
          { label: 'Cardápio', icon: '📖' },
          { label: 'Sacola', icon: '🛍', badge: 2 },
          { label: 'Pedidos', icon: '📄' },
        ].map((tab) => {
          const isActive = tab.label === 'Pedidos';
          return (
            <TouchableOpacity
              key={tab.label}
              style={styles.bottomTab}
              onPress={() => {
                if (tab.label === 'Início' && onNavigateHome) {
                  onNavigateHome();
                } else if (tab.label === 'Cardápio' && onNavigateMenu) {
                  onNavigateMenu();
                } else if (tab.label === 'Sacola' && onNavigateCart) {
                  onNavigateCart();
                }
              }}
              activeOpacity={0.8}
            >
              <View style={styles.bottomIconWrapper}>
                <Text style={[styles.bottomIcon, isActive && styles.bottomIconActive]}>
                  {tab.icon}
                </Text>
                {tab.badge ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{tab.badge}</Text>
                  </View>
                ) : null}
              </View>
              <Text style={[styles.bottomLabel, isActive && styles.bottomLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};
