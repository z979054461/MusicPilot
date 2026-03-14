import React from 'react';
import { Typography } from 'antd';

const { Title, Paragraph } = Typography;

const Content: React.FC = () => {
  return (
    <div>
      <Title level={2}>欢迎使用 MusicPilot</Title>
      <Paragraph>
        MusicPilot 是一个开源的音乐库自动化管理工具，专注于解决音乐爱好者的核心需求：
        资源发现 → 下载 → 整理 → 播放 的完整闭环。
      </Paragraph>
      <Paragraph>
        当前版本：v0.1.0 (开发中)
      </Paragraph>
    </div>
  );
};

export default Content;