import { colors } from '@/theme/colors';
import { st } from '@/theme/style';
import { useFormikContext } from 'formik';
import React from 'react';
import {
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle
} from 'react-native';
import CustomText from './CustomText';

type Props = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  backgroundColor?: string;
  icon?: React.ReactNode;
  submit?: boolean;
  loading?: boolean;
};

const Button1: React.FC<Props> = ({
  title,
  onPress,
  disabled = false,
  style,
  textStyle,
  backgroundColor = colors.primary[500],
  icon,
  submit = false,
  loading = false,
}) => {
  const formik = submit ? useFormikContext<any>() : null;

  const handlePress = () => {
    if (loading || disabled) return;
    if (submit && formik) {
      formik.handleSubmit();
    } else if (onPress) {
      onPress();
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled || loading}
      style={[
        styles.button,
        { backgroundColor: disabled || loading ? '#ccc' : backgroundColor },
        style,
      ]}
    >
      <View style={[st.flex.row, { alignItems: 'center', justifyContent: 'center' }]}>
        {loading ? (
          <CustomText style={[styles.buttonText, textStyle]}>...جاري</CustomText>
        ) : (
          <CustomText style={[styles.buttonText, textStyle]}>{title}</CustomText>
        )}
        {icon && icon}
      </View>
    </TouchableOpacity>
  );
};

export default Button1;

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
  buttonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
});