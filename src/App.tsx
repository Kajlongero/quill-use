import { type RefObject } from "react";

import ReactQuill, { type DeltaStatic } from "react-quill-new";

import useQuillEditor from "./hooks/useQuill";

import { QuillEditor } from "./components/Editor/Quill";
import { defaultModules, formats } from "./config/quill";

export const App = () => {
  const { content, handleChange, quillRef, getDelta } = useQuillEditor({
    initialValue: "<p>¡Empieza a escribir tu documento aquí!</p>",
    onChange: (content: string, delta: DeltaStatic) => {
      console.log("Contenido HTML:", content);
      console.log("Delta:", delta);
    },
  });

  const handleGetDelta = () => {
    const delta = getDelta();
    console.log("Delta actual:", JSON.stringify(delta, null, 2));
  };

  return (
    <main className="w-full min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Editor de Reportes
          </h1>
          <p className="text-gray-600">
            Generador de documentos con microservicios
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">
              Editor de Contenido
            </h2>
            <QuillEditor
              value={content}
              onChange={handleChange}
              forwardedRef={quillRef as RefObject<ReactQuill>}
              modules={defaultModules}
              formats={formats}
              placeholder="Escribe tu documento aquí..."
              height="400px"
              className="mb-4"
            />
            <div className="flex gap-4 mt-6">
              <button
                onClick={handleGetDelta}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Ver Delta (Console)
              </button>

              <button
                onClick={() => console.log("Enviar a microservicio PDF")}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                Generar PDF
              </button>

              <button
                onClick={() => console.log("Enviar a microservicio DOCX")}
                className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
              >
                Generar DOCX
              </button>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">
              Vista Previa
            </h3>
            <div
              className="prose max-w-none border rounded p-4 bg-gray-50 min-h-32 ql-editor"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </div>
        </div>
      </div>
    </main>
  );
};
