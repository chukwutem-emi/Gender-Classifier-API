import { GenderizeResponse } from "../types/genderizeTypes";

export const getGender = async (name: string): Promise<GenderizeResponse> => {
    
    const controller = new AbortController();

    setTimeout(() => {
        controller.abort();
    }, 2000);

    const response = await fetch(`https://api.genderize.io/?name=${name}`, {
        method: "GET",
        headers: {
            "Content-Type" : "application/json"
        },
        signal: controller.signal
    });

    const data : GenderizeResponse = await response.json();
    return data
}
