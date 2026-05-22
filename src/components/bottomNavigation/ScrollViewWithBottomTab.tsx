import { Animated, ScrollViewProps, FlatListProps } from 'react-native';
import { useRef } from 'react';
import BottomNavBar from './index';
import Header from '../header/header';
import HeaderFilters from '../headerFilterItems';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

type ScrollViewCustomProps = Animated.AnimatedProps<ScrollViewProps> & {
  children?: React.ReactNode;
  style?: any;
  screenName?: string;
};

type FlatListCustomProps<T> = Animated.AnimatedProps<FlatListProps<T>> & {
  style?: any;
  screenName: string;
};

type ScrollProps<T> = {
  useFlatList?: boolean;
  homeHeader?: boolean;
  enableKeyboardAware?: boolean;
} & (
  | ({ useFlatList: true } & FlatListCustomProps<T>)
  | ({ useFlatList?: false } & ScrollViewCustomProps)
);

const containerHeight = 60;

const AnimatedKeyboardAwareScrollView = Animated.createAnimatedComponent(KeyboardAwareScrollView);

const Scroll = <T extends any>({
  children,
  style,
  screenName,
  useFlatList = false,
  homeHeader,
  enableKeyboardAware = false,
  ...props
}: ScrollProps<T>) => {
  const scrollY = useRef(new Animated.Value(0)).current;

  const clampedScroll = useRef(Animated.diffClamp(scrollY, 0, containerHeight)).current;

  const bottomTabTranslate = useRef(
    clampedScroll.interpolate({
      inputRange: [0, containerHeight],
      outputRange: [0, containerHeight * 2],
      extrapolate: 'clamp',
    }),
  ).current;

  const renderHomeHeader = () => {
    if (!homeHeader) return null;
    return (
      <Animated.View>
        <Header />
        <HeaderFilters />
      </Animated.View>
    );
  };

  const scrollContent = (
    <>
      {renderHomeHeader()}
      {children}
    </>
  );

  const sharedScrollProps = {
    onScroll: Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
      useNativeDriver: true,
    }),
    keyboardShouldPersistTaps: 'handled' as const,
    bounces: false,
    overScrollMode: 'never' as const,
    style,
    scrollEventThrottle: 16,
    ...(props as ScrollViewCustomProps),
  };

  return (
    <>
      {useFlatList ? (
        <Animated.FlatList
          onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
            useNativeDriver: true,
          })}
          keyboardShouldPersistTaps="handled"
          bounces={false}
          overScrollMode="never"
          style={style}
          scrollEventThrottle={16}
          {...(props as FlatListCustomProps<T>)}
          ListHeaderComponent={
            <>
              {renderHomeHeader()}
              {(props as FlatListCustomProps<T>).ListHeaderComponent}
            </>
          }
        />
      ) : enableKeyboardAware ? (
        <AnimatedKeyboardAwareScrollView {...sharedScrollProps} bottomOffset={20} enabled={true}>
          {scrollContent}
        </AnimatedKeyboardAwareScrollView>
      ) : (
        <Animated.ScrollView {...sharedScrollProps}>{scrollContent}</Animated.ScrollView>
      )}

      <Animated.View style={{ bottom: 0, transform: [{ translateY: bottomTabTranslate }] }}>
        <BottomNavBar screenName={screenName} />
      </Animated.View>
    </>
  );
};

export default Scroll;
