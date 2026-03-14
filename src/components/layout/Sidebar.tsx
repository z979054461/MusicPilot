import React from 'react';
import { Menu } from 'antd';
import {
  HomeOutlined,
  SearchOutlined,
  FolderOpenOutlined,
  PlayCircleOutlined,
  SettingOutlined,
} from '@ant-design/icons';

const Sidebar: React.FC = () => {
  return (
    <Menu
      mode="inline"
      defaultSelectedKeys={['1']}
      items={[
        {
          key: '1',
          icon: <HomeOutlined />,
          label: '首页',
        },
        {
          key: '2',
          icon: <SearchOutlined />,
          label: '资源发现',
        },
        {
          key: '3',
          icon: <FolderOpenOutlined />,
          label: '音乐库',
        },
        {
          key: '4',
          icon: <PlayCircleOutlined />,
          label: '播放器',
        },
        {
          key: '5',
          icon: <SettingOutlined />,
          label: '系统设置',
        },
      ]}
    />
  );
};

export default Sidebar;