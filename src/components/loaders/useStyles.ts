import { StyleSheet, Dimensions } from 'react-native';
import { s } from '@src/utils/scale';

const { width } = Dimensions.get('window');

export const useDetailsSkeletonStyles = () => {
  return StyleSheet.create({
    container: {
      padding: s(16),
    },
    titleSkeleton: {
      width: '90%',
      height: s(30),
      backgroundColor: '#E1E9EE',
      borderRadius: s(4),
      marginBottom: s(10),
    },
    categoryContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      marginBottom: s(10),
    },
    categorySkeleton: {
      width: s(80),
      height: s(15),
      backgroundColor: '#B0BEC5',
      borderRadius: s(4),
      marginRight: s(10),
    },
    imageSkeleton: {
      width: '100%',
      height: s(200),
      backgroundColor: '#E1E9EE',
      borderRadius: s(10),
      marginBottom: s(20),
    },
    imageSkeleton2: {
      width: '100%',
      height: s(100),
      backgroundColor: '#E1E9EE',
      borderRadius: s(10),
      marginBottom: s(20),
    },
    authorContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: s(20),
    },
    authorImageSkeleton: {
      width: s(40),
      height: s(40),
      borderRadius: s(20),
      backgroundColor: '#E1E9EE',
      marginRight: s(10),
    },
    authorTextContainer: {
      justifyContent: 'center',
    },
    authorNameSkeleton: {
      width: s(120),
      height: s(15),
      backgroundColor: '#B0BEC5',
      borderRadius: s(4),
      marginBottom: s(5),
    },
    publishDateSkeleton: {
      width: s(80),
      height: s(12),
      backgroundColor: '#B0BEC5',
      borderRadius: s(4),
    },
    textContainer: {
      marginTop: s(10),
    },
    textSkeleton: {
      width: '100%',
      height: s(15),
      backgroundColor: '#E1E9EE',
      borderRadius: s(4),
      marginBottom: s(10),
    },
  });
};

export const useFullSizeSkeletonStyles = () => {
  return StyleSheet.create({
    cardContainer: {
      width: width - 20,
      backgroundColor: '#ffffff',
      borderRadius: 10,
      overflow: 'hidden',
      marginBottom: 15,
      marginHorizontal: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 5,
      padding: 10,
    },
    skeletonImage: {
      width: '100%',
      height: 200,
      borderRadius: 10,
      backgroundColor: '#E1E9EE',
    },
    skeletonTextContainer: {
      padding: 10,
    },
    skeletonTitle: {
      width: '80%',
      height: 20,
      backgroundColor: '#E1E9EE',
      borderRadius: 4,
    },
    skeletonCategory: {
      width: '50%',
      height: 15,
      backgroundColor: '#E1E9EE',
      borderRadius: 4,
      marginTop: 5,
    },
    skeletonSummary: {
      width: '90%',
      height: 15,
      backgroundColor: '#E1E9EE',
      borderRadius: 4,
      marginTop: 10,
    },
    skeletonTime: {
      width: '30%',
      height: 15,
      backgroundColor: '#E1E9EE',
      borderRadius: 4,
      marginTop: 20,
    },
  });
};

export const useHeaderSkeletonStyles = () => {
  return StyleSheet.create({
    tabContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      paddingVertical: 10,
      backgroundColor: '#E1E9EE',
    },
    tabSkeleton: {
      width: '15%',
      height: 20,
      backgroundColor: '#B0BEC5',
      borderRadius: 4,
    },
    buttonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginVertical: 5,
      paddingHorizontal: 10,
    },
    buttonSkeleton: {
      width: '20%',
      height: 25,
      backgroundColor: '#E1E9EE',
      borderRadius: 20,
    },
  });
};

export const useListSkeletonStyles = () => {
  return StyleSheet.create({
    container: {
      paddingHorizontal: s(16),
      backgroundColor: '#FFF',
    },
    skeletonItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: s(16),
      padding: s(10),
      borderBottomWidth: s(1),
      borderBottomColor: '#E0E0E0',
    },
    imageSkeleton: {
      width: s(80),
      height: s(80),
      borderRadius: s(4),
      backgroundColor: '#E0E0E0',
      marginRight: s(12),
    },
    textContainer: {
      flex: 1,
    },
    titleSkeleton: {
      width: '80%',
      height: s(20),
      backgroundColor: '#E0E0E0',
      marginBottom: s(8),
      borderRadius: s(4),
    },
    subTextContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    timeSkeleton: {
      width: s(50),
      height: s(12),
      backgroundColor: '#E0E0E0',
      borderRadius: s(4),
      marginRight: s(10),
    },
    categorySkeleton: {
      width: s(80),
      height: s(12),
      backgroundColor: '#E0E0E0',
      borderRadius: s(4),
    },
  });
};
