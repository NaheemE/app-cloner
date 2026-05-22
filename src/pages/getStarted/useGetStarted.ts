import { useAppSelector } from '@src/slice/store';
import { fetchPageData } from '@src/services';
import { useQuery } from '@tanstack/react-query';

export const useGetStarted = ({ slug }: { slug: string }) => {
  const selectedLanguage = useAppSelector((state) => state.language.selectedLanguage);

  const extractBlocks = (layout: any) => {
    const blocksArr: any[] = [];
    layout?.forEach((block: any) => {
      blocksArr.push(block);

      if (block.section) {
        block.section.forEach((section: any) => {
          if (section.Blocks) {
            section.Blocks.forEach((innerBlock: any) => {
              blocksArr.push(innerBlock);
            });
          }
        });
      }
    });

    return blocksArr;
  };

  const { data: dataCollection, isFetching } = useQuery({
    queryKey: ['blocksMetaData', selectedLanguage, slug],
    queryFn: () => fetchPageData(slug, selectedLanguage),
  });

  const blocks = extractBlocks(dataCollection?.layout || []);

  return {
    dataCollection,
    blocks,
    isFetching,
  };
};
