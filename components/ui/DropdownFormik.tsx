import { st } from '@/theme/style';
import { useField, useFormikContext } from 'formik';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';

type Props = {
  label: string;
  name: string;
  items: { label: string; value: string }[];
};

const DropdownFormik: React.FC<Props> = ({ label, name, items }) => {
  const [open, setOpen] = useState(false);
  const [field, meta, helpers] = useField(name);
  const { setFieldValue, setFieldTouched } = useFormikContext();

  const showError = meta.touched && meta.error;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <DropDownPicker
        open={open}
        setOpen={setOpen}
        value={field.value}
        items={items}
        setValue={(callback) => {
          const value = callback(field.value);
          helpers.setValue(value);
        }}
        placeholder="اختر من القائمة"
        searchable={true}
        searchPlaceholder="ابحث..."
        zIndex={1000}
        onClose={() => setFieldTouched(name, true)}
        style={[
          styles.dropdown,
          st.bg.white,
          showError && styles.dropdownError
        ]}
        dropDownDirection="AUTO"
        listMode="MODAL"
        rtl={true}
        textStyle={{ textAlign: 'right' }}
      />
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
    marginBottom: 16,
    zIndex: 1000, // مهم لتفادي مشاكل التراكب
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
    color: '#333',
    fontWeight: '600',
    textAlign: 'right',
  },
  dropdown: {
    borderColor: '#ccc',
    borderRadius: 8,
    minHeight: 48,
  },
  dropdownError: {
    borderColor: 'red',
  },
  errorText: {
    marginTop: 4,
    color: 'red',
    fontSize: 13,
    textAlign: 'right',
  },
});

export default DropdownFormik;