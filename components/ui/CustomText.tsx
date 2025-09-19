import React from 'react';
import { Text as RNText, StyleSheet, TextProps } from 'react-native';

const CustomText: React.FC<TextProps> = ({ style, ...props }) => {
  return <RNText style={[styles.text, style]} {...props} />;
};

export default CustomText;

const styles = StyleSheet.create({
  text: {
    fontFamily: 'Cairo_400Regular',
    fontSize: 16,
    color: '#333',
  },
});