export interface ProxyConfig {
  url: string;
  targetUrl: string;
}

export const setupProxyExample = () => {
  const proxyConfig: ProxyConfig = {
    url: '/api/proxy',
    targetUrl: 'https://your-sls-dashboard-url/',
  };

  // 示例代码 - 需要在服务器端实现
  /*
  app.use(proxyConfig.url, (req, res, next) => {
    const proxy = httpProxy.createProxyServer({
      target: proxyConfig.targetUrl,
      changeOrigin: true,
      headers: {
        host: new URL(proxyConfig.targetUrl).host,
      },
    });

    // 修改响应头
    proxy.on('proxyRes', (proxyRes) => {
      // 移除限制性头
      delete proxyRes.headers['x-frame-options'];
      delete proxyRes.headers['content-security-policy'];
      
      // 添加允许嵌入的头
      proxyRes.headers['x-frame-options'] = 'ALLOWALL';
    });

    proxy.web(req, res, next);
  });
  */

  return proxyConfig;
};

/**
 * 获取代理URL
 * 如果您有一个代理服务器，可以使用此函数获取代理URL
 * 
 * @param originalUrl 原始URL
 * @param proxyBaseUrl 代理服务器基础URL
 * @returns 代理URL
 */
export const getProxiedUrl = (originalUrl: string, proxyBaseUrl = '') => {
  if (!proxyBaseUrl || !originalUrl) {
    return originalUrl;
  }

  try {
    const baseUrl = proxyBaseUrl.charAt(proxyBaseUrl.length - 1) === '/' 
      ? proxyBaseUrl 
      : proxyBaseUrl + '/';
    if (baseUrl.indexOf('?url=') !== -1) {
      return baseUrl + encodeURIComponent(originalUrl);
    } else if (baseUrl.indexOf('?') !== -1) {
      return baseUrl + '&url=' + encodeURIComponent(originalUrl);
    } else {
      return baseUrl + '?url=' + encodeURIComponent(originalUrl);
    }
  } catch (e) {
    console.error('Invalid URL:', originalUrl, e);
    return originalUrl;
  }
}; 
