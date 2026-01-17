import { useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const buttons = [
  ['C', '±', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
];

export default function HomeScreen() {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');

  const onPress = (value: string) => {
    if (value === 'C') {
      setDisplay('0');
      setExpression('');
      return;
    }

    if (value === '=') {
      try {
        const result = eval(
          expression.replace('×', '*').replace('÷', '/').replace('−', '-')
        );
        setDisplay(String(result));
        setExpression(String(result));
      } catch {
        setDisplay('Error');
      }
      return;
    }

    const newExp = expression + value;
    setExpression(newExp);
    setDisplay(newExp);
  };

  return (
    <ThemedView style={styles.container}>
      {/* Display */}
      <ThemedView style={styles.display}>
        <ThemedText type="title" style={styles.displayText}>
          {display}
        </ThemedText>
      </ThemedView>

      {/* Buttons */}
      <ThemedView style={styles.keypad}>
        {buttons.flat().map((btn, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.button,
              btn === '0' && styles.zeroButton,
              ['+', '−', '×', '÷', '='].includes(btn) && styles.operator,
            ]}
            onPress={() => onPress(btn)}
          >
            <ThemedText style={styles.buttonText}>{btn}</ThemedText>
          </TouchableOpacity>
        ))}
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'flex-end',
  },
  display: {
    minHeight: 120,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
    marginBottom: 12,
    borderRadius: 16,
  },
  displayText: {
    fontSize: 48,
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  button: {
    width: '22%',
    aspectRatio: 1,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  zeroButton: {
    width: '47%',
  },
  operator: {
    backgroundColor: '#ff9f0a',
  },
  buttonText: {
    fontSize: 22,
  },
});
