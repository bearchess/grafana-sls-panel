import React, { useEffect, useRef } from 'react';
import { PanelProps } from '@grafana/data';
import { SLSPanelOptions } from './types';
import { css } from '@emotion/css';
import { useStyles2 } from '@grafana/ui';
import { generateWrapperHtml } from './utils';
import { getProxiedUrl } from './proxy';

interface Props extends PanelProps<SLSPanelOptions> {}

export const SLSPanel: React.FC<Props> = ({ options, width, height }) => {
  const styles = useStyles2(getStyles);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const { 
    slsUrl, 
    proxyUrl,
    useProxy,
    allowScripts, 
    useSrcdoc,
    height: customHeight 
  } = options;

  // 处理URL，如果需要使用代理
  const finalUrl = useProxy && proxyUrl ? getProxiedUrl(slsUrl, proxyUrl) : slsUrl;

  useEffect(() => {
    // 这个效果可以用于处理iframe加载后的任何操作
    if (iframeRef.current && finalUrl && useSrcdoc) {
      // 尝试设置srcdoc以使用我们的包装HTML
      try {
        const wrapperHtml = generateWrapperHtml(finalUrl, allowScripts);
        iframeRef.current.srcdoc = wrapperHtml;
      } catch (e) {
        console.error('Error setting iframe srcdoc:', e);
      }
    }
  }, [finalUrl, allowScripts, useSrcdoc]);

  if (!slsUrl) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.noData}>请在面板选项中输入SLS仪表板URL</div>
      </div>
    );
  }

  // 确定sandbox属性
  let sandboxAttributes = 'allow-same-origin';
  if (allowScripts) {
    sandboxAttributes += ' allow-scripts allow-popups allow-forms allow-downloads';
  }

  return (
    <div className={styles.wrapper}>
      <iframe
        ref={iframeRef}
        src={useSrcdoc ? undefined : finalUrl}
        title="阿里云SLS仪表板"
        width="100%"
        height={customHeight || '100%'}
        className={styles.iframe}
        sandbox={sandboxAttributes}
        allow="fullscreen"
      />
    </div>
  );
};

const getStyles = () => {
  return {
    wrapper: css`
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    `,
    iframe: css`
      border: 0;
      width: 100%;
      height: 100%;
    `,
    noData: css`
      text-align: center;
      color: #aaa;
    `,
  };
}; 
