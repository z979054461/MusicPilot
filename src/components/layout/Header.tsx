import React from 'react';
import { Space, Typography } from 'antd';

const { Title } = Typography;

const Header: React.FC = () => {
  return (
    <Space>
      <Title level={3} style={{ margin: 0 }}>
        🎵 MusicPilot
      </Title>
    </Space>
  );
};

export default Header;