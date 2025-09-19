import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

import { colors } from '@/theme/colors';
import { st } from '@/theme/style';

type Props = {
  title: React.ReactNode;
  showBack?: boolean;
};

export default function RoundedTopGradientBox({ title, showBack = true }: Props) {
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={[colors.primary[500],colors.primary[500]]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={[
        st.wScreen,
        st.h(120),
        st.spacing.pt(50),
        st.spacing.pb(20),
        st.spacing.px(20),
        st.radius.bottom(20),
        {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          shadowColor: colors.primary[500],
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.3,
          shadowRadius: 15,
          elevation: 10,
        },
      ]}
    >
      {showBack && (
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            position: 'absolute',
            left: 20,
            top: 50,
          }}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
      )}

      <Text
        style={[
          st.fontSize.xl,
          st.fontWeight.bold,
          st.fg.white,
          {
            textShadowColor: 'rgba(0,0,0,0.1)',
            textShadowOffset: { width: 1, height: 1 },
            textShadowRadius: 3,
          },
        ]}
      >
        {title}
      </Text>
    </LinearGradient>
  );
}