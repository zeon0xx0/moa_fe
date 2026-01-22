import api from './axiosInstance';

export const getNotificationCount = async () => {
  const response = await api.get('/notification/user');

  if (response.status === 204) {
    return 0;
  }

  const notifications = response.data ?? [];
  return notifications.filter(n => !n.isRead).length;
};

export const getNotifications = async () => {
  const response = await api.get('/notification/user');

  if (response.status === 204) {
    return [];
  }

  return response.data ?? [];
};
