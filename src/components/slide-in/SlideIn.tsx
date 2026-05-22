import React, { useRef, useState, useEffect, ReactElement } from 'react';
import { Animated, Easing, StyleSheet } from 'react-native';
import { usePrevious } from '@src/hooks';

type SlideInProps = {
  readonly children: ReactElement | ReactElement[];
  readonly offset: number;
  readonly visible: boolean;
};

export const SlideIn = (props: SlideInProps): ReactElement | null => {
  const { children, offset: offsetValue, visible: visibility } = props;

  const position = useRef(new Animated.Value(visibility ? 0 : offsetValue)).current;

  const [visible, setVisible] = useState(visibility);

  const prevVisible = usePrevious(visible);

  useEffect(() => {
    if (visibility && !prevVisible) {
      setVisible(visibility);
    }
    if (visibility !== prevVisible) {
      Animated.timing(position, {
        duration: 500,
        easing: Easing.bezier(0.2833, 0.99, 0.31833, 0.99),
        toValue: visibility ? 0 : offsetValue,
        useNativeDriver: false,
      }).start(() => setVisible(visibility));
    }
  }, [prevVisible, visibility, offsetValue, position]);

  if (!visible) {
    return null;
  }

  return (
    <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateY: position }] }]}>
      {children}
    </Animated.View>
  );
};
