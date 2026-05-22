import { useTranslation } from 'react-i18next';
import { Text, View, Pressable, TextInput, Modal } from 'react-native';
import { s } from '@src/utils/scale';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useStyles } from './useStyles';
import { useNewsLetterBlock } from './useNewsLetterBlock';
export default function NewsLetterBlock() {
  const { t } = useTranslation();
  const { email, setEmail, error, modalVisible, handleSubscribe, openModal, toggleModal } =
    useNewsLetterBlock();
  const styles = useStyles();
  return (
    <View style={styles.main}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={toggleModal}
      >
        <View style={styles.modalBg}>
          <View style={styles.modalContainer}>
            <Text style={styles.header}>{t('CONFIRM_SUBSCRIPTION')}</Text>
            <Text style={styles.subscribeText}>{t('SUBSCRIBE_DESC')}</Text>
            <View style={styles.btnContainer}>
              <Pressable style={styles.confirmBtn} onPress={handleSubscribe}>
                <Text style={styles.textWhite}>{t('CONFIRM')}</Text>
              </Pressable>
              <Pressable style={styles.cancelBtn} onPress={toggleModal}>
                <Text style={styles.textWhite}>{t('CANCEL')}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
      <Text
        style={{
          ...styles.txt,
          marginLeft: s(-35),
        }}
      >
        {t('NEWSLETTER')}
      </Text>
      <Text style={styles.txt}>{t('SUBSCRIPTION')}</Text>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="example@gmail.com"
          style={{
            width: '75%',
          }}
          onChangeText={setEmail}
          value={email}
        />
        <Pressable style={styles.btn} onPress={openModal}>
          <MaterialIcon name="arrow-top-right" size={40} color="white" />
        </Pressable>
      </View>
      {error && <Text style={styles.errMsg}>{error}</Text>}
    </View>
  );
}
