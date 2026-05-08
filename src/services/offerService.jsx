

// Función para enviar una propuesta de intercambio
export const createOffer = async (offerData) => {
    try {
        const response = await fetch('http://localhost:3000/api/mensajes', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(offerData)
        });

        if (!response.ok) {
            throw new Error('Error al enviar la propuesta de intercambio');
        }

        return await response.json();
    } catch (error) {
        console.error("Fallo en offerService:", error);
        throw error;
    }
};

// Si tenías una función para obtener los mensajes recibidos, sería algo así:
export const getOffers = async (userId) => {
    try {
        const response = await fetch(`http://localhost:3000/api/mensajes/receptor/${userId}`);
        if (!response.ok) throw new Error('Error al cargar los mensajes');
        return await response.json();
    } catch (error) {
        console.error("Fallo en offerService:", error);
        throw error;
    }
};