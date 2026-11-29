import test from "node:test";
import assert from "node:assert/strict";
import { toJsonLd } from "../src/lib/jsonld.ts";

test("toJsonLd neutraliza </script> para no cerrar el bloque JSON-LD", () => {
	const payload = { name: "</script><script>alert(1)</script>" };
	const out = toJsonLd(payload);

	assert.equal(out.includes("</script>"), false);
	assert.equal(out.includes("<"), false);
});

test("toJsonLd produce JSON válido y conserva el valor original", () => {
	const payload = {
		name: "Vídeo <3 & 'comillas' \"dobles\"",
		url: "https://elisawaves.es/media/video/abc?x=1&y=2",
		position: 1,
	};
	const out = toJsonLd(payload);

	assert.deepEqual(JSON.parse(out), payload);
	assert.equal(JSON.stringify(JSON.parse(out)), JSON.stringify(payload));
});

test("toJsonLd devuelve null cuando el valor no es serializable", () => {
	assert.equal(toJsonLd(undefined), "null");
});
