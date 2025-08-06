'use client';
import { useEffect } from 'react';
import { Layout, Menu, Card, Typography, Button, Space, Avatar, message } from 'antd';
import {
  UserOutlined,
  IdcardOutlined,
  BookOutlined,
  StarOutlined,
  CheckCircleOutlined,
  LogoutOutlined,
  ProfileOutlined,
} from '@ant-design/icons';
import styles from './dashboard.module.css'; 

const { Header, Content } = Layout;
const { Title, Text } = Typography;

const studentInfo = {
  fullName: "Stevanus Gabriel",
  studentId: "2021001",
  semester: "3th Semester",
  gpa: "3.85",
  status: "Active",
};

export default function Dashboard() {
  useEffect(() => {
    message.success(`Welcome back, ${studentInfo.fullName}!`);
  }, []);

  return (
    <Layout className={styles.container}>
      <Header className={styles.header}>
        <div className={styles.headerTitle}>Student Dashboard</div>
        <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['1']} style={{ flex: 1 }}>
          <Menu.Item key="1" icon={<ProfileOutlined />}>Dashboard</Menu.Item>
          <Menu.Item key="2" icon={<UserOutlined />}>Profile</Menu.Item>
        </Menu>
      </Header>

      <Content className={styles.content}>
        <Card
          className={styles.card}
          bordered={false}
          title={
            <div className={styles.cardTitle}>
              <div>
                <Title level={4} style={{ margin: 0 }}>{studentInfo.fullName}</Title>
                <Text type="secondary">Welcome, student!</Text>
              </div>
            </div>
          }
        >
          <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
            <Text className={styles.infoText}><IdcardOutlined /><strong>{studentInfo.studentId}</strong></Text>
            <Text className={styles.infoText}><BookOutlined /><strong>{studentInfo.semester}</strong></Text>
            <Text className={styles.infoText}><StarOutlined /><strong>{studentInfo.gpa}</strong></Text>
            <Text className={styles.infoText}><CheckCircleOutlined /><strong>{studentInfo.status}</strong></Text>

            <div className={styles.actions}>
              <Button type="primary" icon={<ProfileOutlined />} className={styles.logout}>View Profile</Button>
              <Button icon={<LogoutOutlined />} className={styles.logout}>Log Out</Button>
            </div>
          </Space>
        </Card>
      </Content>
    </Layout>
  );
}
