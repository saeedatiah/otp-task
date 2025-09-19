import { st } from '@/theme/style';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';

import LogoA from '@/icons/logoA';
import LogoArabic from '@/icons/LogoArabic';
import LogoH from '@/icons/LogoH';
import LogoQ from '@/icons/logoQ';
import LogoT from '@/icons/logoT';

const LogoAnimation = () => {
  // 6 عناصر كل عنصر فيه translateY و translateX
  const translateY0 = useRef(new Animated.Value(-100)).current;
  const translateX0 = useRef(new Animated.Value(0)).current;

  const translateY1 = useRef(new Animated.Value(-100)).current;
  const translateX1 = useRef(new Animated.Value(0)).current;

  const translateY2 = useRef(new Animated.Value(-100)).current;
  const translateX2 = useRef(new Animated.Value(0)).current;

  const translateY3 = useRef(new Animated.Value(-100)).current;
  const translateX3 = useRef(new Animated.Value(0)).current;

  const translateY4 = useRef(new Animated.Value(-100)).current;
  const translateX4 = useRef(new Animated.Value(0)).current;

  const translateY5 = useRef(new Animated.Value(-100)).current;
  const translateX5 = useRef(new Animated.Value(0)).current;

  const anims = [
    { translateY: translateY0, translateX: translateX0 },
    { translateY: translateY1, translateX: translateX1 },
    { translateY: translateY2, translateX: translateX2 },
    { translateY: translateY3, translateX: translateX3 },
    { translateY: translateY4, translateX: translateX4 },
    { translateY: translateY5, translateX: translateX5 },
  ];

  useEffect(() => {
    anims.forEach(({ translateY, translateX }, index) => {
      const delay = index * 300;

      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 0,
          duration: 2000,
          delay,
          easing: Easing.bounce,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(translateX, {
            toValue: 15,
            duration: 300,
            delay,
            useNativeDriver: true,
          }),
          Animated.timing(translateX, {
            toValue: -15,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(translateX, {
            toValue: 5,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(translateX, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    });
  }, []);

  const animatedStyles = anims.map(({ translateX, translateY }) => ({
    transform: [{ translateY }, { translateX }],
  }));

  return (
    <View style={[st.w(150), st.h(100), st.bg.success, st.flex.center]}>
      <View style={[st.flex.row, st.flex.justify.center]}>
        <Animated.View style={animatedStyles[0]}><LogoT /></Animated.View>
        <Animated.View style={animatedStyles[1]}><LogoA /></Animated.View>
        <Animated.View style={animatedStyles[2]}><LogoArabic /></Animated.View>
      </View>

      <View style={[st.flex.row, st.flex.justify.around]}>
        <Animated.View style={animatedStyles[3]}><LogoQ /></Animated.View>
        <Animated.View style={animatedStyles[4]}><LogoA /></Animated.View>
        <Animated.View style={animatedStyles[5]}><LogoH /></Animated.View>
      </View>
    </View>
  );
};

export default LogoAnimation;