import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useField } from 'formik';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Props = {
  name: string;
  label: string;
};

const GenderSwitchFormik: React.FC<Props> = ({ name, label }) => {
  const [field, , helpers] = useField(name);
  const value = field.value === true;

  // animated value من 0 إلى 1
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: value ? 1 : 0,
      duration: 300,
      easing: Easing.out(Easing.circle),
      useNativeDriver: false, // لون الخلفية لا يمكن تحريكه بالnative driver
    }).start();
  }, [value]);

  // تحريك الدائرة (thumb)
  const translateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [4, 44], // من اليسار (4) إلى اليمين (44)
  });

  // تدرج لون الخلفية بين الوردي والأزرق
  const backgroundColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#F4C2C2', '#7EC8E3'], // وردي فاتح - أزرق فاتح
  });

  const toggle = () => {
    helpers.setValue(!value);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <Pressable onPress={toggle}>
        <Animated.View
          style={[
            styles.switchBase,
            { backgroundColor },
          ]}
        >
          <Animated.View
  style={[
    styles.thumb,
    { transform: [{ translateX }] },
  ]}
>
  <MaterialCommunityIcons
    name={value ? 'human-male' : 'human-female'}
    size={24}
    color="#000"
  />
</Animated.View>
        </Animated.View>
      </Pressable>
    </View>
  );
};

export default GenderSwitchFormik;

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    textAlign: 'right',
    color: '#333',
  },
  switchBase: {
    width: 80,
    height: 40,
    borderRadius: 20,
    padding: 4,
    justifyContent: 'center',
  },
  thumb: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fff',
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#000',
  },
});