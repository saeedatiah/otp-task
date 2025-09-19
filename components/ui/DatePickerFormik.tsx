import { useField, useFormikContext } from 'formik';
import React, { useState } from 'react';
import { Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import DatePicker from 'react-native-date-picker';
import CustomText from './CustomText';

type Props = {
  label: string;
  name: string;
};

const DatePickerFormik: React.FC<Props> = ({ label, name }) => {
  const [open, setOpen] = useState(false);
  const { setFieldValue } = useFormikContext();
  const [field, meta, helpers] = useField(name);

  const displayDate = field.value ? new Date(field.value).toLocaleDateString('ar-EG') : 'اختر التاريخ';

  return (
    <View style={styles.container}>
      <CustomText style={styles.label}>{label}</CustomText>

      <TouchableOpacity onPress={() => setOpen(true)} style={styles.input}>
        <CustomText style={{ color: field.value ? '#000' : '#aaa', fontSize: 16 }}>
          {displayDate}
        </CustomText>
      </TouchableOpacity>

      {meta.touched && meta.error && (
        <CustomText style={styles.errorText}>{meta.error}</CustomText>
      )}

      <Modal transparent={true} animationType="slide" visible={open}>
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <DatePicker
              mode="date"
              locale="ar"
              date={field.value ? new Date(field.value) : new Date()}
              onDateChange={(date) => helpers.setValue(date.toISOString())}
              maximumDate={new Date()}
            />
            <TouchableOpacity onPress={() => setOpen(false)} style={styles.doneButton}>
              <CustomText style={styles.doneText}>تم</CustomText>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default DatePickerFormik;

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    color: '#333',
    textAlign: 'right',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    justifyContent: 'center',
    minHeight: 48,
    backgroundColor: '#fff',
  },
  errorText: {
    marginTop: 4,
    color: 'red',
    fontSize: 13,
    textAlign: 'right',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: '#00000099',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    paddingBottom: 20,
  },
  doneButton: {
    padding: 15,
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#ccc',
  },
  doneText: {
    fontSize: 18,
    color: '#007aff',
    fontWeight: '600',
  },
});