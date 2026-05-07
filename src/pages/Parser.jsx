import React from "react";

export default function App() {
  const [xml, setXml] = React.useState(`<?xml version="1.0"?>
<shop>
  <product id="1">
    <name> Test Exemple </name>
    <price> 1500 </price>
  </product>
</shop>`);

  const [json, setJson] = React.useState("");

  React.useEffect(() => {
    convertXML();
  }, [xml]);

  const convertXML = async () => {
    try {
      const { XMLParser } = await import("fast-xml-parser");

      const parser = new XMLParser({
        ignoreAttributes: false,
        format: true,
      });

      const result = parser.parse(xml);

      setJson(JSON.stringify(result, null, 2));
    } catch (error) {
      setJson("Erreur XML : " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-6 text-center">
          XML → JSON Converter
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="bg-white rounded-2xl shadow-lg p-4">
            <h2 className="text-2xl font-semibold mb-4">
              XML Input
            </h2>

            <textarea
              value={xml}
              onChange={(e) => setXml(e.target.value)}
              className="w-full h-[500px] border rounded-xl p-4 font-mono text-sm outline-none resize-none"
              placeholder="Paste XML here..."
            />
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-4">
            <h2 className="text-2xl font-semibold mb-4">
              JSON Output
            </h2>

            <pre className="w-full h-[500px] overflow-auto bg-black text-green-400 rounded-xl p-4 text-sm">
{json}
            </pre>
          </div>

        </div>

      </div>
    </div>
  );
}
