import { useState, useEffect } from 'react';
import { fetchSpecialEvents } from '@src/services/commonService';
import { YouthFestivalType } from '@src/types/common';

export const useSpecialEventsBlock = ({ data }: { data: any }) => {
  const [graphData, setGraphData] = useState<YouthFestivalType | null>(null);

  useEffect(() => {
    if (data) {
      setGraphData(data);
    } else {
      const fetchData = async () => {
        const result = await fetchSpecialEvents();
        setGraphData(result);
      };
      fetchData();
    }
  }, [data]);

  const leadingDistricts = graphData?.leadingDistrict?.sort((a, b) => b.point - a.point) || [];
  const topSchools = graphData?.performingSchools?.sort((a, b) => b.point - a.point) || [];

  return {
    leadingDistricts,
    topSchools,
  };
};
