export interface QuillEditorProps {
  value?: string;
  onChange?: (content: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  theme?: "snow" | "bubble";
  height?: string;
  className?: string;
}

export interface ToolbarConfig {
  container: (string | string[])[][];
}

export interface QuillModules extends Record<string, unknown> {
  toolbar?: (string | string[] | Record<string, unknown>)[][] | boolean;
  clipboard?: {
    matchVisual: boolean;
  };
}

export interface QuillFormats {
  [key: string]: string[];
}
