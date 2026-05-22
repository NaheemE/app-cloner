import { SafeAreaView, ScrollView } from 'react-native';
import React from 'react';
import Header from '@src/components/header/header';
import DFooter from '@src/components/dFooter';
import Scroll from '@src/components/bottomNavigation/ScrollViewWithBottomTab';
import { Routes } from '@src/route';
import ReporterNewsList from './ReporterNewsList';
import ReporterInterviewList from './ReporterInterviewList';
import ReporterArticleList from './ReporterArticleList';
import { useStyles } from './useStyles';

const NewsByReporter = (props: any) => {
  const styles = useStyles();

  return (
    <SafeAreaView style={styles.main}>
      <Header back={true} chat={true} />
      <Scroll style={styles.scrollContainer} screenName={Routes.NewsByReporter}>
        <ScrollView contentContainerStyle={styles.contentContainer}>
          <ReporterNewsList slug={props?.route?.params?.slug} />
          <ReporterArticleList slug={props?.route?.params?.slug} />
          <ReporterInterviewList slug={props?.route?.params?.slug} />
        </ScrollView>
        <DFooter />
      </Scroll>
    </SafeAreaView>
  );
};

export default NewsByReporter;
