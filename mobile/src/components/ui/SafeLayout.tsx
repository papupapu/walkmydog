import { SafeAreaView } from 'react-native-safe-area-context';
import type { Edge } from 'react-native-safe-area-context';
import type { StyleProp, ViewStyle } from 'react-native';

interface SafeLayoutProps {
  children: React.ReactNode;
  edges?: Edge[];
  style?: StyleProp<ViewStyle>;
}

export function SafeLayout({ children, edges = ['top'], style }: SafeLayoutProps) {
  return (
    <SafeAreaView edges={edges} mode="padding" style={style ?? { flex: 1 }}>
      {children}
    </SafeAreaView>
  );
}
