// app.js - frontend
document.addEventListener("DOMContentLoaded", () => {
  const descEl = document.getElementById("descripcion");
  const brandEl = document.getElementById("marca");
  const btn = document.getElementById("generar");
  const result = document.getElementById("result");
  const note = document.getElementById("note");

  btn.addEventListener("click", async () => {
    const descripcion = descEl.value.trim();
    const marca = brandEl.value.trim();
    if (!descripcion || !marca) {
      note.textContent = "Por favor completa ambos campos.";
      return;
    }

    // UI: estado de carga
    btn.disabled = true;
    btn.textContent = "Generando... ⏳";
    note.textContent = "";
    result.innerHTML = "";

    try {
      const resp = await fetch("/api/generar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ descripcion, marca })
      });

      const data = await resp.json();

      if (!resp.ok) {
        // Mensaje claro si backend envía error específico
        note.textContent = data?.message || "❌ Error al generar el mockup. Intenta de nuevo.";
      } else if (data.imageUrl) {
        // imageUrl puede ser data URL (base64) o URL externa
        result.innerHTML = `<p>Mockup generado para <strong>${marca}</strong>:</p>
                            <img src="${data.imageUrl}" alt="Mockup IA" style="max-width:100%;border-radius:8px;">`;
      } else if (data.descripcionGemini) {
        // fallback textual cuando Gemini devuelve texto en vez de imagen
        result.innerHTML = `<p>Gemini respondió (texto):</p><pre>${data.descripcionGemini}</pre>`;
      } else {
        note.textContent = "No se recibió imagen del servidor.";
      }
    } catch (err) {
      console.error("frontend error:", err);
      note.textContent = "⚠️ Error de conexión con el servidor.";
    } finally {
      btn.disabled = false;
      btn.textContent = "Generar Producto";
    }
  });
});

