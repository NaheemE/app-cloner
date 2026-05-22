import { Routes } from '@src/route';
import { vs } from '@src/utils';
import { ReactElement } from 'react';
import { HomeIcon, ImageIcon, ProfileIcon, SearchIcon, ShortsIcon } from '@src/assets';

export const menuItems: { name: string; icon: ReactElement; screenName: string }[] = [
  {
    name: 'HOME',
    icon: <HomeIcon color="#fff" height={vs(25)} width={vs(25)} />,
    screenName: Routes.GetStarted,
  },
  // {
  //   name: 'Shorts',
  //   icon: <ShortsIcon color="#fff" height={vs(25)} width={vs(25)} />,
  //   screenName: Routes.Shorts,
  // },
  {
    name: 'STORIES',
    icon: <ImageIcon color="#fff" height={vs(21)} width={vs(21)} />,
    screenName: Routes.VisualStoriesFullBlock,
  },
  {
    name: 'SEARCH',
    icon: <SearchIcon color="#fff" height={vs(20)} width={vs(20)} />,
    screenName: Routes.Search,
  },
  {
    name: 'ME',
    icon: <ProfileIcon color="#fff" height={vs(25)} width={vs(25)} />,
    screenName: Routes.Profile,
  },
];
