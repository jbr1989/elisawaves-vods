/**
 * Serializa datos para incrustarlos en un `<script type="application/ld+json">`.
 *
 * `JSON.stringify` no escapa `<`, así que un valor con `</script>` cerraría el
 * bloque antes de tiempo y permitiría inyectar HTML/JS. Se escapa `<` como
 * `\u003c`: sigue siendo JSON válido y el navegador lo interpreta igual.
 */
export function toJsonLd(value: unknown): string {
	const json = JSON.stringify(value);
	if (json === undefined) return "null";
	return json.replace(/</g, "\\u003c");
}
