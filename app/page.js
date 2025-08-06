'use client';
import Link from 'next/link';
import { Button, Typography, Card } from 'antd';

const { Title, Text } = Typography;

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f0f2f5',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
    }}>
      <Card
        style={{
          maxWidth: 500,
          width: '100%',
          padding: 32,
          borderRadius: 12,
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          textAlign: 'center',
        }}
      >
        <Title level={2}>Welcome to the Student Portal</Title>
        <Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>
          Access your dashboard and manage your academic information easily.
        </Text>
        <Link href="/dashboard" passHref>
          <Button type="primary" size="large">
            Go to Dashboard
          </Button>
        </Link>
      </Card>
    </div>
  );
}
