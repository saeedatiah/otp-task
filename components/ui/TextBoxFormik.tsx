import { st } from '@/theme/style';
import { useField, useFormikContext } from 'formik';
import React from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

type Props = {
  label: string;
  name?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  icon?: React.ReactNode; // الأيقونة التي ستظهر قبل الـ TextInput
} & TextInputProps;

const TextBoxFormik: React.FC<Props> = ({
  label,
  name = '',
  value,
  onChangeText,
  icon,
  ...rest
}) => {
  const [field, meta, helpers] = useField(name);
  const formik = useFormikContext();
  const isFormikField =
    name !== '' &&
    formik !== undefined &&
    formik.values !== undefined &&
    Object.prototype.hasOwnProperty.call(formik.values, name);

  const inputValue = isFormikField ? field.value : value;
  const handleChange = isFormikField ? helpers.setValue : onChangeText;
  const handleBlur = isFormikField ? () => helpers.setTouched(true) : rest.onBlur;
  const showError = isFormikField && meta.touched && meta.error;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputWrapper, showError && styles.inputError, st.bg.white]}>
        {icon && <View>{icon}</View>}
        <TextInput
          value={inputValue}
          onChangeText={handleChange}
          onBlur={handleBlur}
          style={[styles.input]}
          placeholderTextColor="#aaa"
          {...rest}
        />
      </View>
      {showError && (
        <Text style={styles.errorText}>
          {typeof meta.error === 'string' ? meta.error : String(meta.error)}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    marginBottom: 2,
    color: '#333',
    fontWeight: '600',
  },
  inputWrapper: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    textAlign: 'right',
  },
  inputError: {
    borderColor: 'red',
  },
  errorText: {
    marginTop: 1,
    color: 'red',
    fontSize: 12,
  },
});

export default TextBoxFormik;