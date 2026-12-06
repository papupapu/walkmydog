import { TouchableOpacity, View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState, useEffect, useRef } from 'react';

interface StartWalkButtonProps {
  onPress: () => void;
  disabled?: boolean;
}

export function StartWalkButton({ onPress, disabled = false }: StartWalkButtonProps) {
  const [isPressed, setIsPressed] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Subtle pulse animation
    Animated.loop(
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 2000,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const animatedStyle = {
    transform: [
      { scale: scaleAnim },
      { scale: pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.02] }) },
    ],
  };

  const handlePressIn = () => {
    if (!disabled) {
      setIsPressed(true);
      Animated.timing(scaleAnim, {
        toValue: 0.96,
        duration: 100,
        useNativeDriver: true,
      }).start();
    }
  };

  const handlePressOut = () => {
    if (!disabled) {
      setIsPressed(false);
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }).start();
    }
  };

  const handlePress = () => {
    if (!disabled) {
      onPress();
    }
  };

  return (
    <Animated.View style={animatedStyle}>
      <TouchableOpacity
        className="w-full h-16 rounded-xl items-center justify-center shadow-fab"
        style={[
          styles.button,
          disabled && styles.buttonDisabled,
        ]}
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={disabled ? 1 : 0.9}
        disabled={disabled}
      >
        <View className="flex-row items-center gap-3">
          <View className="w-10 h-10 rounded-full bg-white/20 items-center justify-center">
            <Ionicons name="play" size={28} color="white" />
          </View>
          <View>
            <Text className="text-heading-md text-white font-bold">Inizia passeggiata</Text>
            <Text className="text-body-sm text-white/80">Tocca per iniziare il tracking GPS</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: 'var(--color-primary)',
  },
  buttonDisabled: {
    backgroundColor: 'var(--color-text-muted)',
  },
});