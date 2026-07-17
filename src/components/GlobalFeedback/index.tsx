import { App } from 'antd';
import { useEffect } from 'react';
import { setMessageApi } from '@/utils/feedback';

export default function GlobalFeedback() {
  const { message } = App.useApp();

  useEffect(() => {
    setMessageApi(message);
    return () => setMessageApi(undefined);
  }, [message]);

  return null;
}
