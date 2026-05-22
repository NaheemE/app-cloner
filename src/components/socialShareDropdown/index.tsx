import { Dimensions, Modal, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { useStyles } from './useStyles';
import { vs } from '@src/utils';
import { useDropDownDataList } from './useDropDownDataList';
const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface SocialShareDropDownProps {
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  position: { x: number; y: number } | null;
  article?: any;
}

const SocialShareDropDown = ({ show, setShow, position, article }: SocialShareDropDownProps) => {
  const getLeftPosition = () => {
    if (!position) return 0;
    const dropdownWidth = vs(175);
    return Math.min(position.x, SCREEN_WIDTH - dropdownWidth);
  };
  const styles = useStyles(getLeftPosition);
  const dropDownDataList = useDropDownDataList(article);

  return (
    <Modal transparent visible={show} animationType="fade">
      <Pressable style={{ flex: 1 }} onPress={() => setShow(false)}>
        {position && (
          <View style={{ ...styles.dropDown, top: position.y }}>
            {dropDownDataList.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={item.onPress}
                activeOpacity={0.7}
                style={[
                  styles.dropDownBtn,
                  index < dropDownDataList.length - 1 && { borderBottomWidth: vs(0.6) },
                ]}
              >
                {item.icon}
                <Text style={styles.dropdownListText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </Pressable>
    </Modal>
  );
};

export default SocialShareDropDown;
