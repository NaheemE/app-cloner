import Config from 'react-native-config';

type PPData = {
  title: string;
  description: string;
};

export const privacyPolicydata: PPData[] = [
  {
    title: 'Privacy Policy',
    description: `At ${Config.PUBLIC_CLIENT_URL}, we are committed to protecting your privacy. The following discloses our information gathering and dissemination practices of personal and non-personal information we collect when you visit our site. \nWe may use your IP address (the unique identifier associated with your server) to help diagnose problems with our server, and to administer our website. We also may use your IP address to gather broad demographic information. \nWe may collect anonymous information that allows us to review information about the date, time and duration of visits to our website without identifying you. The purpose of this is to enable us to monitor the effectiveness of, and constantly improve our website. These log records contain no personal data of any kind. \nAreas of our website use sessions and login management. If you choose to make contact with us and provide personally identifiable data, we may keep a record of this information so as to serve you in a most efficient and effective way. We may disclose personal information if we are required to do so by law or we in good faith believe that such action is necessary to: (i) protect and defend our rights and property; (i) protect the personal safety or property of others.`,
  },
  {
    title: 'Security',
    description: `Once in our possession, we take responsible precautions to protect the personal information we hold about you from misuse, loss and unauthorized access, modification or disclosure. However, no data transmission over the internet can be guaranteed to be completely secure. We therefore cannot warrant the security of any information you provide to use over the internet and you do so at your own risk. \nThis site may contain links to other sites. Prajasakti is not responsible for the privacy practices or the content of such websites. \nIf you have any questions about this Privacy Statement, the practices of this site, or your dealings with this website, you can contact us for all questions comments or suggestions on ${Config.PUBLIC_CLIENT_URL}. This Privacy Policy is subject to change at any time and we recommend that you review it regularly for changes.`,
  },
];
