import axios from "axios";
export async function getcards() {
    try {
        const response = await axios.get(
            "https://flowboard-api-virid.vercel.app/cards",
            {
                headers: {
                    "X-Workspace": "public",
                }
            }
        );

        return response.data;

    } catch (error) {
        console.log("Get cards error:", error);
        
    }
}


export async function getcardedit(id) {
    try {
        const response = await axios.get(
            "https://flowboard-api-virid.vercel.app/cards/"+id,
            {
                headers: {
                    "X-Workspace": "public",
                }
            }
        );

        return response.data;

    } catch (error) {
        console.log("Get cards error:", error);
        
    }
}
export async function ubdateCards(id,cardEdit) {
    try {
        const response = await axios.put(
            "https://flowboard-api-virid.vercel.app/cards/"+id,
            cardEdit,
            {
                headers: {
                    "X-Workspace": "public",
                },
                params:{
                    password: "1234"
                }
            }
        );

        return response.data;

    } catch (error) {
        console.log("Get cards error:", error);
        
    }
}