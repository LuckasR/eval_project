function getApiAuth() {
    const apiKey = import.meta.env.VITE_API_KEY;

    const val =  btoa(apiKey + ":");
    console.log("API Auth:", val); // Debug log to verify the value
    return val;
}

export default getApiAuth;