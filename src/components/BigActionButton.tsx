import { Pressable, StyleSheet, Text } from 'react-native';

type Props = {
  label: string;
  onPress: () => void;
  tone?: 'primary' | 'secondary' | 'danger';
};

export function BigActionButton({ label, onPress, tone = 'primary' }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, styles[tone], pressed && styles.pressed]}
    >
      <Text style={[styles.label, tone === 'secondary' && styles.secondaryLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 66,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginBottom: 12,
  },
  primary: {
    backgroundColor: '#c86b3c',
  },
  secondary: {
    backgroundColor: '#f3ead7',
    borderWidth: 1,
    borderColor: '#ddcfb2',
  },
  danger: {
    backgroundColor: '#b9483f',
  },
  pressed: {
    opacity: 0.88,
  },
  label: {
    fontSize: 22,
    fontWeight: '800',
    color: '#fffdf9',
  },
  secondaryLabel: {
    color: '#493526',
  },
});