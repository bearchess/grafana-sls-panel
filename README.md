# Alibaba Cloud SLS Dashboard Panel

这个Grafana面板插件允许您在Grafana仪表板中嵌入阿里云日志服务(SLS)的仪表板。

## 功能特点

- 直接在Grafana中嵌入阿里云SLS仪表板
- 可配置iframe沙箱属性，允许脚本执行
- 支持通过代理服务器绕过X-Frame-Options限制
- 使用srcdoc属性注入脚本，移除嵌套iframe的沙箱限制
- 自定义iframe高度
- 支持全屏显示

## 安装

1. 下载此插件到Grafana插件目录:
   ```bash
   cd /var/lib/grafana/plugins  # 或者您的Grafana插件目录
   git clone https://your-repo/grafana-sls-panel
   ```

2. 重启Grafana服务:
   ```bash
   systemctl restart grafana-server
   ```

3. 在Grafana配置文件中允许未签名插件(如果需要):
   ```ini
   [plugins]
   allow_loading_unsigned_plugins = alibaba-sls-dashboard
   ```

## 使用方法

1. 创建一个新的仪表板或编辑现有仪表板
2. 添加一个新的面板
3. 在面板类型选择中，选择"Alibaba SLS Dashboard"
4. 在面板选项中，配置以下选项:
   - **SLS Dashboard URL**: 输入您的SLS仪表板URL
   - **Proxy URL (可选)**: 如果您有代理服务器来绕过X-Frame-Options限制，输入代理服务器URL
   - **Use Proxy**: 是否使用代理URL
   - **Remove X-Frame-Options**: 尝试移除X-Frame-Options头(需要CORS代理)
   - **Allow Scripts**: 允许iframe中的JavaScript执行
   - **Use srcdoc**: 使用srcdoc属性而不是src，以便更好地控制沙箱
   - **Height**: 设置iframe的高度(默认为100%)

## 代理URL配置

如果您设置了代理服务器，可以在"Proxy URL"字段中输入代理服务器的URL。插件支持以下格式的代理URL:

1. 直接代理URL格式:
   ```
   http://your-proxy-server/proxy?url=
   ```
   插件会自动将SLS仪表板URL编码并附加到此URL后

2. 相对路径格式:
   ```
   /api/proxy?url=
   ```
   插件会自动将SLS仪表板URL编码并附加到此URL后

3. 自定义参数格式:
   如果您的代理服务器使用不同的参数名称，可以相应地配置:
   ```
   http://your-proxy-server/proxy?target=
   ```

## 解决常见问题

### X-Frame-Options 限制

如果SLS仪表板设置了X-Frame-Options头，您可能需要使用代理服务器来移除这些限制。您可以:

1. 设置一个简单的反向代理，移除X-Frame-Options和Content-Security-Policy头
2. 使用类似以下的Nginx配置:

```nginx
location /sls-proxy/ {
    proxy_pass https://your-sls-dashboard-url/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    
    # 移除限制性头
    proxy_hide_header X-Frame-Options;
    proxy_hide_header Content-Security-Policy;
    
    # 添加允许嵌入的头
    add_header X-Frame-Options "ALLOWALL";
}
```

### 沙箱限制

如果您的SLS仪表板需要执行JavaScript，请确保在面板选项中启用"允许脚本"选项。这将为iframe添加必要的沙箱属性:

```
allow-scripts allow-same-origin allow-popups allow-forms allow-downloads
```

此外，插件使用srcdoc属性和注入的JavaScript来尝试移除嵌套iframe的沙箱属性，这可能有助于解决某些脚本执行问题。

### 使用srcdoc属性

默认情况下，插件使用iframe的srcdoc属性而不是src属性来加载内容。这允许插件注入自定义JavaScript来尝试移除嵌套iframe的沙箱属性。如果您遇到问题，可以禁用此选项，回退到使用标准src属性。

## 开发

1. 安装依赖:
   ```bash
   npm install
   ```

2. 构建插件:
   ```bash
   npm run build
   ```

3. 开发模式:
   ```bash
   npm run dev
   ```

## 许可证

Apache License 2.0 