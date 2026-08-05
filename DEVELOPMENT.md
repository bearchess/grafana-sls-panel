# 开发指南

## 环境设置

1. 安装Node.js (推荐v14或更高版本)
2. 克隆此仓库
3. 安装依赖:
   ```bash
   npm install
   ```

## 开发工作流程

1. 启动开发服务器:
   ```bash
   npm run dev
   ```

2. 构建插件:
   ```bash
   npm run build
   ```

3. 测试插件:
   ```bash
   npm run test
   ```

## 调试技巧

### 在Grafana中调试

1. 在Grafana配置文件中启用开发模式:
   ```ini
   [app_mode]
   development = true
   ```

2. 在浏览器控制台中查看日志

3. 使用React开发者工具检查组件

### 解决常见问题

#### iframe不显示内容

可能的原因:
- X-Frame-Options头限制
- Content-Security-Policy限制
- 沙箱属性阻止脚本执行

解决方案:
1. 检查浏览器控制台错误
2. 使用浏览器开发者工具网络面板检查响应头
3. 尝试使用代理服务器移除限制性头
4. 确保在面板选项中启用"允许脚本"

#### 沙箱脚本不工作

如果移除沙箱属性的脚本不起作用:
1. 确认脚本在正确的时间执行(DOMContentLoaded事件)
2. 检查是否有跨域限制
3. 尝试使用不同的方法注入脚本

## 代理服务器设置

为了解决X-Frame-Options和CSP限制，您可以设置一个简单的代理服务器:

### Node.js Express代理示例

```javascript
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

app.use('/sls-proxy', createProxyMiddleware({
  target: 'https://your-sls-dashboard-url/',
  changeOrigin: true,
  onProxyRes: function(proxyRes, req, res) {
    // 移除限制性头
    delete proxyRes.headers['x-frame-options'];
    delete proxyRes.headers['content-security-policy'];
    
    // 添加允许嵌入的头
    proxyRes.headers['x-frame-options'] = 'ALLOWALL';
  }
}));

app.listen(3000, () => {
  console.log('Proxy server running on port 3000');
});
```

### Go代理示例

```go
package main

import (
	"net/http"
	"net/http/httputil"
	"net/url"
)

func main() {
	target, _ := url.Parse("https://your-sls-dashboard-url/")
	
	proxy := httputil.NewSingleHostReverseProxy(target)
	
	// 修改响应头
	originalDirector := proxy.Director
	proxy.Director = func(req *http.Request) {
		originalDirector(req)
		req.Host = target.Host
	}
	
	proxy.ModifyResponse = func(resp *http.Response) error {
		// 移除限制性头
		resp.Header.Del("X-Frame-Options")
		resp.Header.Del("Content-Security-Policy")
		
		// 添加允许嵌入的头
		resp.Header.Set("X-Frame-Options", "ALLOWALL")
		return nil
	}
	
	http.HandleFunc("/sls-proxy/", func(w http.ResponseWriter, r *http.Request) {
		proxy.ServeHTTP(w, r)
	})
	
	http.ListenAndServe(":3000", nil)
}
```

## 发布插件

1. 更新版本号:
   - package.json
   - plugin.json

2. 构建插件:
   ```bash
   npm run build
   ```

3. 签名插件(可选):
   ```bash
   npm run sign
   ```

4. 创建发布包:
   ```bash
   zip -r alibaba-sls-dashboard-1.0.0.zip dist/ README.md LICENSE plugin.json
   ``` 