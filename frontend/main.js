document.addEventListener("DOMContentLoaded", () => {

    const btn = document.getElementById("nbt");
    const input = document.getElementById("name");
    const msg = document.getElementById("msg");
    const lista = document.getElementById("listaUsuarios");

    // Verificación de seguridad
    if (!btn || !input) {
        console.error("No se encontraron los elementos del DOM");
        return;
    }

    // Cargar usuarios al iniciar
    cargarUsuarios();

    btn.addEventListener("click", async () => {

        const nombre = input.value.trim();

        if (!nombre) {
            msg.textContent = "Escribe un nombre";
            return;
        }

        try {
            const response = await fetch("http://localhost:3000/api/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: nombre })
            });

            const data = await response.json();

            msg.textContent = data.message;

            input.value = "";

            cargarUsuarios();

        } catch (error) {
            console.error(error);
            msg.textContent = "Error al guardar";
        }

    });

    async function cargarUsuarios() {
        try {
            const response = await fetch("http://localhost:3000/api/users");
            const users = await response.json();

            lista.innerHTML = "";

            users.forEach(user => {
                const li = document.createElement("li");
                li.textContent = `${user.id} - ${user.name}`;
                lista.appendChild(li);
            });

        } catch (error) {
            console.error("Error cargando usuarios", error);
        }
    }

});