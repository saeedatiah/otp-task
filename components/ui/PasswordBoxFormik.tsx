import { st } from '@/theme/style';
import { useField } from 'formik';
import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Props = {
  label: string;
  name: string;
  placeholder?: string;
  icon?: React.ReactNode;
};

const PasswordBoxFormik: React.FC<Props> = ({ label, name, placeholder, icon }) => {
  const [field, meta, helpers] = useField(name);
  const [showPassword, setShowPassword] = useState(false);

  const hasError = meta.touched && meta.error;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={[styles.inputWrapper, hasError && styles.inputError]}>
        {icon && <View style={styles.iconWrapper}>{icon}</View>}
        <TextInput
          value={field.value}
          onChangeText={helpers.setValue}
          onBlur={() => helpers.setTouched(true)}
          placeholder={placeholder}
          placeholderTextColor="#aaa"
          secureTextEntry={!showPassword}
          style={[styles.input, st.bg.white]}
        />
        <Pressable onPress={() => setShowPassword(prev => !prev)}>
          <Text style={styles.toggle}>{showPassword ? 'إخفاء' : 'عرض'}</Text>
        </Pressable>
      </View>

      {hasError && <Text style={styles.errorText}>{meta.error}</Text>}
    </View>
  );
};

export default PasswordBoxFormik;

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    marginBottom: 2,
    color: '#333',
    fontWeight: '600',
    textAlign: 'right',
  },
  inputWrapper: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  iconWrapper: {
    marginLeft: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
    color: '#000',
    textAlign: 'right',
  },
  toggle: {
    paddingHorizontal: 8,
    color: '#007AFF',
    fontSize: 14,
  },
  inputError: {
    borderColor: 'red',
  },
  errorText: {
    marginTop: 1,
    color: 'red',
    fontSize: 12,
    textAlign: 'right',
  },
});