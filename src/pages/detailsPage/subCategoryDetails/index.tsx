import { View } from 'react-native';
import React from 'react';
import DetailsPage from '@src/pages/detailsPage';

const SubCategoryDetails = (props: any) => {
  return (
    <View style={{ flex: 1 }}>
      <DetailsPage slug={props?.route.params?.slug} />
    </View>
  );
};

export default SubCategoryDetails;
