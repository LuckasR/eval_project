import { XMLParser } from "fast-xml-parser";

export function parseProductsXML(xml) {
  const parser = new XMLParser({ ignoreAttributes: false });
  const data = parser.parse(xml);
  return data.prestashop.products.product;
}

export function parseProductDetailXML(xml) {
  const parser = new XMLParser({ ignoreAttributes: false });
  const data = parser.parse(xml);
  return data.prestashop.product;
}
