/**
 * 移除iframe的sandbox属性的辅助脚本
 * 这个函数返回一个可以注入到iframe中的脚本，用于移除sandbox属性
 */
export const getSandboxRemovalScript = (): string => {
  return `
    <script>
      // 在iframe加载后尝试移除sandbox属性
      function removeSandboxAttributes() {
        try {
          // 查找所有iframe元素
          var iframes = document.querySelectorAll('iframe');
          
          // 遍历所有iframe元素
          iframes.forEach(function(iframe) {
            // 如果iframe有sandbox属性，移除它
            if (iframe.hasAttribute('sandbox')) {
              console.log('Removing sandbox attribute from iframe:', iframe);
              iframe.removeAttribute('sandbox');
            }
          });
          
          console.log('Sandbox removal script executed successfully');
        } catch (e) {
          console.error('Error in sandbox removal script:', e);
        }
      }

      // 在DOMContentLoaded时执行
      window.addEventListener('DOMContentLoaded', removeSandboxAttributes);
      
      // 也在load事件时执行，以防DOMContentLoaded已经触发
      window.addEventListener('load', removeSandboxAttributes);
      
      // 定期检查并移除sandbox属性（处理动态加载的iframe）
      setInterval(removeSandboxAttributes, 2000);
      
      // 尝试覆盖iframe的创建
      try {
        // 保存原始的createElement方法
        var originalCreateElement = document.createElement;
        
        // 覆盖createElement方法
        document.createElement = function() {
          // 调用原始方法
          var element = originalCreateElement.apply(document, arguments);
          
          // 如果创建的是iframe，添加一个事件监听器
          if (arguments[0].toLowerCase() === 'iframe') {
            // 在iframe加载完成后移除sandbox属性
            element.addEventListener('load', function() {
              if (this.hasAttribute('sandbox')) {
                console.log('Removing sandbox from dynamically created iframe');
                this.removeAttribute('sandbox');
              }
            });
          }
          
          return element;
        };
      } catch (e) {
        console.error('Error overriding createElement:', e);
      }
    </script>
  `;
};

/**
 * 生成一个包装HTML，用于嵌入SLS仪表板
 * 这个函数返回一个HTML字符串，其中包含iframe和移除sandbox属性的脚本
 */
export const generateWrapperHtml = (slsUrl: string, allowScripts = true): string => {
  // 确定sandbox属性
  let sandboxAttributes = 'allow-same-origin';
  if (allowScripts) {
    sandboxAttributes += ' allow-scripts allow-popups allow-forms allow-downloads';
  }
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>SLS Dashboard</title>
      <style>
        body, html {
          margin: 0;
          padding: 0;
          height: 100%;
          overflow: hidden;
        }
        iframe {
          width: 100%;
          height: 100%;
          border: none;
        }
      </style>
      ${getSandboxRemovalScript()}
    </head>
    <body>
      <iframe src="${slsUrl}" sandbox="${sandboxAttributes}" allow="fullscreen"></iframe>
    </body>
    </html>
  `;
}; 
