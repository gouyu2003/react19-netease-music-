import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    color: {
      primary: string;
      secondary: string;
    };
    size: Record<string, never>;
    mixin: {
      wrapv1: string;
      textNowWrap: string;
    };
  }
}
