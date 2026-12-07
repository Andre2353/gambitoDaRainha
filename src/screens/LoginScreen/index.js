import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { ButtonPrimary } from '../../components/ButtonPrimary';
import { ButtonOutline } from '../../components/ButtonOutline';
import { colors } from '../../themes/colors';
import { styles } from './style';

export const LoginScreen = ({ onNavigateHome }) => {
  const [activeTab, setActiveTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const isLogin = activeTab === 'login';

  const handleSubmit = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Atenção', 'Preencha e-mail e senha para continuar.');
      return;
    }
    if (onNavigateHome) {
      onNavigateHome();
      return;
    }
    Alert.alert(
      isLogin ? 'Bem-vindo ao Gambito' : 'Conta criada',
      isLogin ? `Entrando como ${email}` : `Cadastro realizado para ${email}`
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.safeArea}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <Text style={styles.brandIcon}>♖</Text>
            <Text style={styles.brandTitle}>GAMBITO</Text>
          </View>
          <Text style={styles.subtitle}>
            Cozinha artesanal & tabuleiro. Faça sua primeira jogada.
          </Text>
        </View>

        <View style={styles.dividerDashed} />

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tabButton, isLogin && styles.tabButtonActive]}
            onPress={() => setActiveTab('login')}
            activeOpacity={0.85}
          >
            <Text style={[styles.tabText, isLogin && styles.tabTextActive]}>
              Entrar
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabButton, !isLogin && styles.tabButtonActive]}
            onPress={() => setActiveTab('register')}
            activeOpacity={0.85}
          >
            <Text style={[styles.tabText, !isLogin && styles.tabTextActive]}>
              Criar conta
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>E-mail</Text>
            <TextInput
              style={styles.input}
              placeholder="lucas@email.com"
              placeholderTextColor={colors.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Senha</Text>
            <View style={styles.passwordWrapper}>
              <TextInput
                style={styles.passwordInput}
                placeholder="••••••••"
                placeholderTextColor={colors.textMuted}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword((prev) => !prev)}
                activeOpacity={0.7}
              >
                <Text style={styles.eyeText}>{showPassword ? '🙈' : '👁'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {isLogin && (
            <TouchableOpacity
              style={styles.forgotButton}
              onPress={() =>
                Alert.alert('Recuperar senha', 'Enviaremos um link para seu e-mail.')
              }
            >
              <Text style={styles.forgotText}>Esqueci minha senha</Text>
            </TouchableOpacity>
          )}

          <ButtonPrimary
            titulo={isLogin ? 'Entrar na partida' : 'Criar conta'}
            onPress={handleSubmit}
            style={styles.submitButton}
          />
        </View>

        <View style={styles.orContainer}>
          <View style={styles.orLine} />
          <Text style={styles.orText}>ou continue com</Text>
          <View style={styles.orLine} />
        </View>

        <View style={styles.socialRow}>
          <ButtonOutline
            titulo="Google"
            icone={<Text style={styles.socialIcon}>G</Text>}
            onPress={() => Alert.alert('Google', 'Login com Google')}
          />
          <ButtonOutline
            titulo="Apple"
            icone={<Text style={styles.socialIcon}></Text>}
            onPress={() => Alert.alert('Apple', 'Login com Apple')}
          />
        </View>

        <View style={styles.dividerDashed} />

        <Text style={styles.clubText}>
          Acumule pontos a cada jogada e suba de nível no Clube Gambito.
        </Text>

        <TouchableOpacity
          style={styles.guestButton}
          onPress={() => {
            if (onNavigateHome) {
              onNavigateHome();
            } else {
              Alert.alert('Cardápio', 'Explorando cardápio sem cadastro');
            }
          }}
        >
          <Text style={styles.guestText}>Explorar cardápio sem cadastro →</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
