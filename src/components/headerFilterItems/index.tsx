import { useState, useEffect } from 'react';
import TopFilters from './topFilters';
import BottomFilters from './bottomFilters';
import { fetchTopBarData } from '@src/services/commonService';
import { useAppSelector } from '@src/slice/store';
import { HomeTopBarType } from '@src/types';

function HeaderFilters({ label, onPress }: { label?: string; onPress?: any }) {
  const [data, setData] = useState<HomeTopBarType>();
  const [loading, setLoading] = useState(false);
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetch = async () => {
    try {
      setLoading(true);
      const response = await fetchTopBarData({ lang: selectedLanguage });
      setData(response || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, [selectedLanguage]);

  return (
    <>
      <TopFilters data={data?.categories || []} loading={loading} />
      {data?.secondary && (
        <BottomFilters secondaryTitle={data?.secondary} data={data?.links ?? data?.otherLinks} />
      )}
    </>
  );
}

export default HeaderFilters;
