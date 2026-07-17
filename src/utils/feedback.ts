import type { App } from 'antd';

type MessageApi = ReturnType<typeof App.useApp>['message'];

let messageApi: MessageApi | undefined;

export const setMessageApi = (api: MessageApi | undefined) => {
  messageApi = api;
};

export const showError = (content: string) => {
  messageApi?.error(content);
};
