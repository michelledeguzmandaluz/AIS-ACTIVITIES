export const getStudentById = async (id) => {
    // Make a direct request to the legacy system's specific ID endpoint
    const response = await fetch(`https://ais-simulated-legacy.onrender.com/api/students/${id}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    });
    
    // Check if the legacy system returned an error (like a 404 Not Found)
    if (!response.ok) {
        throw new Error(`Student with ID ${id} not found in the legacy database.`);
    }

    // Return the single student object directly
    return await response.json();
};