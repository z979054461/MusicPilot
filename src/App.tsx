import React from 'react';
import { Layout, theme } from 'antd';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Content from './components/layout/Content';

const { Header: AntHeader, Sider, Content: AntContent } = Layout;

function App() {
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <AntHeader style={{ background: colorBgContainer }}>
        <Header />
      </AntHeader>
      <Layout>
        <Sider width={200} style={{ background: colorBgContainer }}>
          <Sidebar />
        </Sider>
        <AntContent style={{ margin: '24px 16px 0' }}>
          <div style={{ padding: 24, minHeight: 360, background: colorBgContainer }}>
            <Content />
          </div>
        </AntContent>
      </Layout>
    </Layout>
  );
}

export default App;