import { PanelPlugin } from '@grafana/data';
import { SLSPanelOptions } from './types';
import { SLSPanel } from './SLSPanel';

export const plugin = new PanelPlugin<SLSPanelOptions>(SLSPanel).setPanelOptions(builder => {
  return builder
    .addTextInput({
      path: 'slsUrl',
      name: 'SLS Dashboard URL',
      description: 'Enter the URL of the Alibaba Cloud SLS dashboard',
      defaultValue: '',
    })
    .addTextInput({
      path: 'proxyUrl',
      name: 'Proxy URL (Optional)',
      description: 'If you have a proxy server to bypass X-Frame-Options, enter its base URL here',
      defaultValue: '',
    })
    .addBooleanSwitch({
      path: 'useProxy',
      name: 'Use Proxy',
      description: 'Whether to use the proxy URL',
      defaultValue: false,
    })
    .addBooleanSwitch({
      path: 'removeFrameOptions',
      name: 'Remove X-Frame-Options',
      description: 'Try to remove X-Frame-Options header (requires CORS proxy)',
      defaultValue: true,
    })
    .addBooleanSwitch({
      path: 'allowScripts',
      name: 'Allow Scripts',
      description: 'Allow scripts to execute in the iframe',
      defaultValue: true,
    })
    .addBooleanSwitch({
      path: 'useSrcdoc',
      name: 'Use srcdoc',
      description: 'Use srcdoc attribute instead of src for better sandbox control',
      defaultValue: true,
    })
    .addTextInput({
      path: 'height',
      name: 'Height',
      description: 'Height of the iframe',
      defaultValue: '100%',
    });
}); 
