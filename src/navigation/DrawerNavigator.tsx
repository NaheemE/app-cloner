import { createDrawerNavigator } from '@react-navigation/drawer';
import { useWindowDimensions } from 'react-native';
import GetStarted from '@src/pages/getStarted';
import { DrawerContent } from '@src/components/drawer/DrawerContent';
import { useAppSelector } from '@src/slice/store';
import { fetchAllCategoriesWitSubCategories } from '@src/services/categoriesService';
import { useEffect, useState } from 'react';

const Drawer = createDrawerNavigator();

export const DrawerNavigator = ({ children }: { children: React.ReactNode }) => {
  const dimensions = useWindowDimensions();
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const [data, setData] = useState([]);
  const [expandedCategoryId, setExpandedCategoryId] = useState<string | null>(null);
  const [isPodcast, setIsPodcast] = useState<string>();

  const fetch = async () => {
    const categories = await fetchAllCategoriesWitSubCategories(selectedLanguage);
    setData(categories?.categories);
  };

  useEffect(() => {
    fetch();
  }, [selectedLanguage]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategoryId((prevId) => (prevId === categoryId ? null : categoryId));
  };

  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        drawerStyle: {
          width: dimensions.width * 0.85,
          backgroundColor: 'transparent',
        },
        swipeEnabled: true,
      }}
      drawerContent={(props) => (
        <DrawerContent
          {...props}
          closeDrawer={() => props.navigation.closeDrawer()}
          data={data}
          expandedCategoryId={expandedCategoryId}
          toggleCategory={toggleCategory}
          setIsPodcast={setIsPodcast}
        />
      )}
    >
      <Drawer.Screen name="AppStack">{() => children}</Drawer.Screen>
    </Drawer.Navigator>
  );
};
