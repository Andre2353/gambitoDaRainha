import { StatusBar } from 'expo-status-bar';
import { AppRouter } from './routes/router';

export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <AppRouter />
    </>
  );
}
