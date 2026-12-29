import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../theme/colors';

type ButtonVariant = 'solid' | 'outline' | 'social';

interface ActionButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  iconName?: string;
  iconColor?: string;
  style?: StyleProp<ViewStyle>;
}

const ActionButton: React.FC<ActionButtonProps> = ({
  title,
  onPress,
  variant = 'solid',
  iconName,
  iconColor,
  style,
}) => {
  const isOutline = variant === 'outline';
  const isSocial = variant === 'social';
  const resolvedIconColor =
    iconColor ??
    (isOutline
      ? COLORS.primary
      : isSocial
      ? COLORS.facebook
      : COLORS.surface);

  return (
    <TouchableOpacity
      activeOpacity={0.82}
      onPress={onPress}
      style={[
        styles.base,
        isOutline && styles.outline,
        isSocial && styles.social,
        style,
      ]}>
      {iconName ? (
        <Ionicons
          name={iconName}
          size={20}
          color={resolvedIconColor}
          style={styles.icon}
        />
      ) : null}
      <Text
        style={[
          styles.label,
          isOutline && styles.outlineLabel,
          isSocial && styles.socialLabel,
        ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  outline: {
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  social: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1.2,
    borderColor: '#BFDBFE',
  },
  icon: {
    marginRight: 10,
  },
  label: {
    color: COLORS.surface,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  outlineLabel: {
    color: COLORS.primary,
  },
  socialLabel: {
    color: COLORS.facebook,
  },
});

export default ActionButton;