// react-day-picker/locale は date-fns v4 の型を再エクスポートするが、
// date-fns v4 の型定義は「.ts 拡張子付きの import」を使っており、このプロジェクトの TypeScript 4.9 では解決できない。
// そのため、使用するロケールだけ型を宣言する(実行時は webpack が正しく解決する)。
declare module 'react-day-picker/locale' {
  export const ja: any;
  export const enUS: any;
}
