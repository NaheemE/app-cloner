import { Pressable, Text, View, Modal } from 'react-native';
import { useState } from 'react';
import Config from 'react-native-config';
import { s, vs } from '@src/utils/scale';
import Pdf from 'react-native-pdf';
import LinearGradient from 'react-native-linear-gradient';
import { useStyles } from './useStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';

const PdfDownloader = ({ node }: { node: any }) => {
  const [show, setShow] = useState(false);
  const styles = useStyles();

  return (
    <View style={{ marginVertical: s(10) }}>
      <View style={styles.container}>
        <Pdf
          source={{
            // uri: `${Config.PUBLIC_IMG_STORE_URL}/${node?.src.replace('/media/', '')}`,
            uri: node?.src,
            cache: true,
          }}
          trustAllCerts={false}
          onError={(error) => {
            console.log(error);
          }}
          singlePage={true}
          scale={1.5}
          style={{ height: s(300) }}
        />
        <View style={styles.overlay}>
          <LinearGradient colors={['rgba(0, 0, 0, 0.1)', 'rgba(0, 0, 0, 0.8)']} style={{ flex: 1 }}>
            <View style={styles.foreground}>
              <Pressable onPress={() => setShow(true)} style={styles.pdfBtn}>
                <Text style={styles.viewText}>View PDF</Text>
              </Pressable>
            </View>
          </LinearGradient>
        </View>
      </View>

      <Modal
        visible={show}
        style={{ flex: 1 }}
        onRequestClose={() => setShow(false)}
        animationType="slide"
        presentationStyle="formSheet"
      >
        <View style={styles.pdfContainer}>
          <Pdf
            source={{
              uri: node?.src,
              cache: true,
            }}
            trustAllCerts={false}
            scrollEnabled={true}
            showsVerticalScrollIndicator={true}
            onError={(error) => {
              console.log(error);
            }}
            style={styles.pdfContainer}
          />
          <Ionicons
            name="close-circle-outline"
            size={vs(30)}
            style={{ position: 'absolute', right: '4%', top: '2%' }}
            onPress={() => setShow(false)}
          />
        </View>
      </Modal>
    </View>
  );
};

export default PdfDownloader;
