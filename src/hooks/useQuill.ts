import ReactQuill from "react-quill-new";
import { useState, useCallback, useRef } from "react";

import type { DeltaStatic } from "react-quill-new";

export interface QuillChangeHandler {
  (
    content: string,
    delta: DeltaStatic,
    source: string,
    editor: ReactQuill.UnprivilegedEditor
  ): void;
}

export interface UseQuillEditorOptions {
  initialValue?: string;
  onChange?: (content: string, delta: DeltaStatic) => void;
}

export interface UseQuillEditorReturn {
  // Estado básico
  content: string;

  // Métodos esenciales
  getDelta: () => DeltaStatic | null;
  setContent: (content: string) => void;

  // Referencias
  quillRef: React.RefObject<ReactQuill | null>;

  // Event handler
  handleChange: QuillChangeHandler;
}

const useQuillEditor = (
  options: UseQuillEditorOptions = {}
): UseQuillEditorReturn => {
  const { initialValue = "", onChange } = options;

  // Estado básico
  const [content, setContentState] = useState<string>(initialValue);

  // Referencia al editor
  const quillRef = useRef<ReactQuill>(null);

  // Obtener Delta actual
  const getDelta = useCallback((): DeltaStatic | null => {
    const editor = quillRef.current?.getEditor();
    return editor ? editor.getContents() : null;
  }, []);

  // Actualizar contenido
  const setContent = useCallback((newContent: string): void => {
    setContentState(newContent);
  }, []);

  // Manejar cambios del editor
  const handleChange = useCallback<QuillChangeHandler>(
    (
      content: string,
      delta: DeltaStatic,
      source: string,
      editor: ReactQuill.UnprivilegedEditor
    ) => {
      setContentState(content);

      // Callback opcional del usuario
      if (onChange) {
        onChange(content, delta);
      }
    },
    [onChange]
  );

  return {
    content,

    getDelta,
    setContent,

    quillRef,

    handleChange,
  };
};

export default useQuillEditor;
