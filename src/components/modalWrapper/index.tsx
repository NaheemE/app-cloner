import React from 'react';
import { Modal, View, TouchableWithoutFeedback, ViewStyle } from 'react-native';
import { useStyles } from './useStyles';

type ModalProps = {
  isVisible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  containerStyle?: ViewStyle;
  animationType?: 'none' | 'slide' | 'fade';
  backdropStyle?: ViewStyle;
};

const ModalWrapper: React.FC<ModalProps> = ({
  isVisible,
  onClose,
  children,
  containerStyle,
  animationType = 'slide',
  backdropStyle,
  ...props
}) => {
  const styles = useStyles();
  return (
    <View>
      <Modal
        visible={isVisible}
        animationType={animationType}
        onRequestClose={onClose}
        transparent={true}
        statusBarTranslucent
        {...props}
      >
        <View style={[styles.overlay, containerStyle]}>
          <TouchableWithoutFeedback onPress={onClose}>
            <View style={[styles.backdrop, backdropStyle]} />
          </TouchableWithoutFeedback>

          {children}
        </View>
      </Modal>
    </View>
  );
};

export { ModalWrapper };
