export async function getLeds() {
    try {
        const response = await fetch("http://172.20.10.3:8080/hi");

        // Check if the request succeeded (status 200-299)
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        let json = await response.json();
        return Array.isArray(json) ? json : null;
    } catch (error) {
        console.error("Fetch failed:", error);
    }
}
