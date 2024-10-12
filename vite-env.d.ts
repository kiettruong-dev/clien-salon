/// <reference types="vite/client" />
/// <reference types="vite/types/importMeta.d.ts" />
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_CLIENT_ID_GOOGLE: string;

}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
