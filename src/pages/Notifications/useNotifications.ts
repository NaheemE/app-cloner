import { useState, useEffect } from 'react';

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  date: string;
  read: boolean;
}

export const useNotifications = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setNotifications([
        {
          id: '1',
          title: 'Welcome to Prajasakti',
          description: 'Thank you for installing our app. Stay updated with the latest news.',
          date: '12 Oct 2023, 10:00 AM',
          read: false,
        },
        {
          id: '2',
          title: 'New Feature Alert',
          description: 'We have introduced a new shorts feature. Check it out now!',
          date: '11 Oct 2023, 09:30 AM',
          read: true,
        },
        {
          id: '3',
          title: 'Breaking News',
          description: 'Important updates on the local elections. Read more to find out.',
          date: '10 Oct 2023, 08:15 AM',
          read: true,
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return {
    notifications,
    loading,
  };
};
