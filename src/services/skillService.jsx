
export const createSkill = async (skillData) => {
    try {
        const response = await fetch('http://localhost:3000/api/skills', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(skillData)
        });

        // Si el backend devuelve un 404 o un 500, lanzamos un error claro
        if (!response.ok) {
            throw new Error(`Error del servidor: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Fallo de conexión en skillService:", error);
        throw error;
    }
};