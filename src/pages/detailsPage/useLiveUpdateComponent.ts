import moment from 'moment';
import { serializeToReact } from './serializeToReact';
import { useAppSelector } from '@src/slice';

export const useLiveUpdateComponent = () => {
  const { isDarkMode } = useAppSelector((state) => state.theme);

  const getUpdateContent = (update: any) => {
    return update?.content ? serializeToReact(update?.content, true, isDarkMode) : null;
  };

  const getRelativeTime = (date: any) => moment(date).fromNow();
  const getExactTime = (date: any) => moment(date).format('MMM DD, YYYY hh:mm A') + ' IST';

  return {
    getUpdateContent,
    getRelativeTime,
    getExactTime,
  };
};
