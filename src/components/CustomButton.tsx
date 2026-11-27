import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'social';
  iconText?: string;
  iconColor?: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  iconText,
  iconColor = '#111827',
}) => {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isPrimary ? styles.primaryButton : styles.socialButton,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {iconText ? (
        <Text style={[styles.icon, { color: iconColor }]}>{iconText}</Text>
      ) : null}
      <Text
        style={[
          styles.buttonText,
          isPrimary ? styles.primaryText : styles.socialText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 6,
  },
  primaryButton: {
    backgroundColor: '#2563EB',
  },
  socialButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  primaryText: {
    color: '#FFFFFF',
  },
  socialText: {
    color: '#111827',
  },
  icon: {
    fontSize: 18,
    fontWeight: '700',
    marginRight: 10,
  },
});

export default CustomButton;