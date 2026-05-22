import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@react-navigation/native';
import FontistoIcon from 'react-native-vector-icons/Fontisto';
import { vs } from '@src/utils/scale';
import { CustomTheme } from '@src/utils/theme';
import { ElectionDataBlockType } from '@src/types/page';
import { useStyles } from './useStyles';
import { useElectionDataBlock } from './useElectionDataBlock';
import { useTranslation } from 'react-i18next';

export function ElectionDataBlock({ block }: { block: ElectionDataBlockType }) {
  const { data, animatedValue, getVisibleContent, navigateToDetailsPage, selectedNews } =
    useElectionDataBlock({ block });
  const { colors } = useTheme() as CustomTheme;
  const styles = useStyles();
  const { t } = useTranslation();

  return (
    <>
      <View style={styles.container}>
        <View style={styles.countContainerText}>
          {data?.link ? (
            <Text style={styles.titleLink} onPress={() => console.log('this is url', data?.link)}>
              {data?.title}
            </Text>
          ) : (
            <Text style={styles.titleText}>{data?.title}</Text>
          )}
          <View style={styles.outerCircle}>
            <Animated.View style={{ ...styles.innerCircle, opacity: animatedValue }} />
          </View>
        </View>
        <View style={styles.countContainer}>
          {data?.partyResults?.map((result) => (
            <View style={{ ...styles.countBox, backgroundColor: result?.color }}>
              <Text style={styles.countText}>
                {result?.seats > 9 ? result?.seats : `0${result?.seats}`}
              </Text>
              <Text style={styles.countTitle}>{result?.party}</Text>
            </View>
          ))}
        </View>
        {data?.showPreviousYear && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>
              Result <Text style={styles.resultYear}>{data?.previousResults?.year}</Text>
            </Text>
            <View style={styles.resultSubContainer}>
              {data?.previousResults?.parties?.map((result, index) => (
                <>
                  <View style={styles.resultView}>
                    <Text style={styles.partyName}>{result.partyName}</Text>
                    <Text style={{ ...styles.resultViewCountText, color: result?.color }}>
                      {result.seats > 9 ? result.seats : `0${result.seats}`}
                    </Text>
                  </View>
                  {index < data?.previousResults?.parties?.length - 1 && (
                    <View style={styles.verticalBar} />
                  )}
                </>
              ))}
            </View>
          </View>
        )}
      </View>

      <View style={{ ...styles.container, marginBottom: vs(30) }}>
        {!data?.contentWithLinks || data?.contentWithLinks?.length < 1 ? (
          <Text style={styles.noDataText}>{t('NO_DATA_FOUND')}</Text>
        ) : (
          <>
            {getVisibleContent()?.map((content: any) => (
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.listItem}
                onPress={() => navigateToDetailsPage(content)}
              >
                <FontistoIcon
                  name="angle-dobule-right"
                  size={vs(14)}
                  color="#EC2222"
                  style={{ paddingTop: vs(6) }}
                />
                <Text
                  style={{
                    ...styles.listText,
                    color: selectedNews === content?.id ? '#EC2222' : colors.text,
                  }}
                >
                  {content?.content}
                </Text>
              </TouchableOpacity>
            ))}
            <View style={{ alignItems: 'flex-end' }}>
              <View style={styles.endDot} />
            </View>
          </>
        )}
      </View>
    </>
  );
}
