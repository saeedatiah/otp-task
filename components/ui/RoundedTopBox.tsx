import { st } from '@/theme/style';
import React from 'react';
import { Text, View } from 'react-native';
type Props = {
  title: string;
  hieght?:number;
};
export default function RoundedTopBox({ title,hieght=100 }:Props) {
  return (
    <View style={[st.wScreen,st.h(hieght),st.bg.primary[500],st.flex.center,st.flex.justify.end,st.spacing.py(18),st.radius.bottom(25)]}>
      <Text style={[st.fg.white,st.fontWeight.bold,st.fontSize.xl]}>{title}</Text>
    </View>
  );
}
