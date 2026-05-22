export type SocialIconsKey = 'instagram' | 'facebook' | 'twitter' | 'whatsapp' | 'youtube';

export type SocialIconConfig = {
  name: string;
  type: 'FontAwesome5' | 'MaterialCommunityIcons' | 'Fontisto';
};

export const socialIconsMap: { [key in SocialIconsKey]: SocialIconConfig } = {
  instagram: { name: 'instagram', type: 'FontAwesome5' },
  facebook: { name: 'facebook', type: 'FontAwesome5' },
  twitter: { name: 'twitter', type: 'FontAwesome5' },
  whatsapp: { name: 'whatsapp', type: 'FontAwesome5' },
  youtube: { name: 'youtube', type: 'FontAwesome5' },
};
