import { useState } from "react";

export default function TesteEslint({ ativo }) {
  if (ativo) {
    const [valor] = useState(0);
    return valor;
  }
  return null;
}
