import {
  DatabaseOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Card, Typography } from 'antd';
import { createStyles } from 'antd-style';
import React from 'react';

const { Paragraph, Text, Title } = Typography;

const useStyles = createStyles(({ token, css }) => ({
  hero: css`
    background: linear-gradient(135deg, ${token.colorPrimaryBg}, ${token.colorBgContainer} 65%);
  `,
  heroContent: css`
    display: flex;
    align-items: center;
    gap: 24px;
    min-height: 150px;

    @media (max-width: 576px) {
      align-items: flex-start;
      flex-direction: column;
    }
  `,
  logo: css`
    width: 88px;
    height: 88px;
    object-fit: contain;
  `,
  title: css`
    margin-bottom: 8px !important;
  `,
  subtitle: css`
    margin-bottom: 8px !important;
    font-size: ${token.fontSizeLG}px;
  `,
  grid: css`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin-top: 16px;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  `,
  cardTitle: css`
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${token.colorText};
  `,
  cardIcon: css`
    color: ${token.colorPrimary};
    font-size: 18px;
  `,
  description: css`
    margin-bottom: 0 !important;
    color: ${token.colorTextSecondary};
  `,
}));

const overviewCards = [
  {
    title: '信息集中管理',
    description: '统一承载海洋中心监测相关数据与业务信息。',
    icon: <DatabaseOutlined />,
  },
  {
    title: '权限安全可控',
    description: '按用户职责提供清晰、安全的功能访问范围。',
    icon: <SafetyCertificateOutlined />,
  },
  {
    title: '协同高效便捷',
    description: '为后续业务模块提供一致的工作入口。',
    icon: <TeamOutlined />,
  },
];

const Welcome: React.FC = () => {
  const { styles } = useStyles();
  const { initialState } = useModel('@@initialState');
  const displayName =
    initialState?.currentUser?.realName ??
    initialState?.currentUser?.username ??
    '用户';

  return (
    <PageContainer title="欢迎">
      <Card className={styles.hero}>
        <div className={styles.heroContent}>
          <img className={styles.logo} src="/logo.svg" alt="MCMIS" />
          <div>
            <Title level={2} className={styles.title}>
              欢迎，{displayName}
            </Title>
            <Paragraph className={styles.subtitle}>
              海洋中心监测信息系统
            </Paragraph>
            <Text type="secondary">
              当前为系统建设阶段，更多业务功能将在后续逐步完善。
            </Text>
          </div>
        </div>
      </Card>

      <div className={styles.grid}>
        {overviewCards.map((item) => (
          <Card
            key={item.title}
            size="small"
            title={
              <span className={styles.cardTitle}>
                <span className={styles.cardIcon}>{item.icon}</span>
                {item.title}
              </span>
            }
          >
            <Paragraph className={styles.description}>
              {item.description}
            </Paragraph>
          </Card>
        ))}
      </div>
    </PageContainer>
  );
};

export default Welcome;
