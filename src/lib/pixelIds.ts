// Varios IDs de pixel/tag ficam guardados na mesma coluna de store_config,
// separados por virgula (ex: "123,456"). Assim nao precisa de migracao.

/** Converte o texto salvo em lista de IDs limpos e sem repeticao. */
export function parseIds(value: string | null | undefined): string[] {
  if (!value) return [];
  const ids = value
    .split(/[,;\s]+/)
    .map((id) => id.trim())
    // so caracteres validos de ID (evita injetar codigo no script)
    .filter((id) => /^[A-Za-z0-9_-]+$/.test(id));
  return Array.from(new Set(ids));
}

/** Junta a lista editada no admin para salvar no banco. */
export function joinIds(ids: string[]): string | null {
  const clean = parseIds(ids.join(","));
  return clean.length ? clean.join(",") : null;
}
