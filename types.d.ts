declare module '*.svg' {
  import * as React from 'react';
  import { SvgProps } from 'react-native-svg';
  const content: React.FC<SvgProps>;
  export default content;
}

declare module '@env' {
  export const API_BASE_URL: string;
  export const FACEBOOK_CLIENT_ID: string;
  export const GOOGLE_CLIENT_ID: string;
}
