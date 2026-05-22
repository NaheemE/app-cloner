import { View, Text, TouchableOpacity } from 'react-native';
import { Linking } from 'react-native';
import { vs } from '@utils/scale';
import { TelegramIcon, WhatsappIcon } from '@assets/index';
import { useAppSelector } from '@slice/store';
import { useStyles } from './useStyles';

interface SocialSubscribeProps {}

const SocialSubscribe: React.FC<SocialSubscribeProps> = () => {
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.9}
        style={[styles.subscribeSection, { backgroundColor: '#40AC65' }]}
        onPress={() => {
          Linking.openURL(
            selectedLanguage === 'te'
              ? 'https://www.whatsapp.com/channel/0029VaSeRWJJf05YLVwC1e05'
              : 'https://whatsapp.com/channel/0029VbAgt9jEFeXre6kOg90X',
          );
        }}
      >
        <View style={styles.textContainer}>
          <Text style={[styles.heading]}>
            {selectedLanguage == 'en'
              ? 'PrajaSakti articles are available on WhatsApp'
              : 'ప్రజాశక్తి కథనాలు వాట్సాప్‌లో అందుబాటులో ఉన్నాయి'}
          </Text>
          <Text style={styles.subText}>
            {selectedLanguage == 'en'
              ? 'Click here to subscribe to our WhatsApp channel'
              : 'మా వాట్సాప్ ఛానెల్‌కు సబ్‌స్క్రైబ్ చేసుకోవడానికి ఇక్కడ క్లిక్ చేయండి..'}
          </Text>
        </View>
        <View style={styles.imageContainer}>
          <WhatsappIcon height={vs(130)} width={vs(130)} />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={0.9}
        style={[styles.subscribeSection, { backgroundColor: '#72B2E0' }]}
        onPress={() => {
          Linking.openURL(
            selectedLanguage === 'te'
              ? 'https://t.me/PrajaSaktiDaily'
              : 'https://t.me/prajasaktiglobal',
          );
        }}
      >
        <View style={styles.textContainer}>
          <Text style={styles.heading}>
            {selectedLanguage == 'en'
              ? 'PrajaSakti articles are available on Telegram'
              : 'దేశాభిమాని వార్తలు ప్రస్తుతం టెలిగ్రామ్ అందుబాటులో ఉన్నాయి'}
          </Text>
          <Text style={styles.subText}>
            {selectedLanguage == 'en'
              ? 'Click here to subscribe to our Telegram channel'
              : 'టెలిగ్రామ్ ఛానల్ సబ్‌స్క్రైబ్ చేయడానికి క్లిక్ చేయండి..'}
          </Text>
        </View>
        <View style={styles.imageContainer}>
          <TelegramIcon style={{ alignSelf: 'flex-end' }} height={vs(110)} width={vs(110)} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default SocialSubscribe;
