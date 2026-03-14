import type { UserData } from "./login-modal"

export const saveUserData = async (userData: UserData) => {
    try {
        const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
        const apiUrl = isLocalhost
            ? 'http://localhost:4000/api/course/courseLogin'
            : 'https://api.bugrecorder.com/api/course/courseLogin'

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        })

        if (!response.ok) {
            console.error('Failed to save user data:', response.status, response.statusText)
            alert('Failed to save user data. Please try again.')
            return null
        }

        const data = await response.json()
        return data
    } catch (error) {
        console.error('Error saving user data:', error)
        throw error
    }
}