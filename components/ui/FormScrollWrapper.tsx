import React, { useRef, useState } from 'react';
import {
    NativeScrollEvent,
    NativeSyntheticEvent,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';

export default function FormScrollWrapper({ children }: { children: React.ReactNode }) {
  const scrollRef = useRef<ScrollView>(null);
  const [showBottomShadow, setShowBottomShadow] = useState(false);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, layoutMeasurement, contentSize } = e.nativeEvent;

    const isBottom = contentOffset.y + layoutMeasurement.height >= contentSize.height - 20;

    setShowBottomShadow(!isBottom && contentSize.height > layoutMeasurement.height);
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView
        ref={scrollRef}
        style={styles.scrollView}
        contentContainerStyle={{ paddingHorizontal: 0, paddingBottom: 20 }}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {children}
      </ScrollView>
{/* 
      {showBottomShadow && (
        <LinearGradient
          colors={['rgba(0,0,0,0.08)', 'transparent']}
          style={styles.shadowOverlay}
        />
      )} */}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    position: 'relative',
  },
  scrollView: {
    flex: 1,
  },
  shadowOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 30,
    zIndex: 10,
  },
});