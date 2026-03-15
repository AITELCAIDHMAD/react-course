import type { UserData } from "./login-modal"

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const saveUserData = async (userData: UserData) => {
    const maxRetries = 5
    let lastError: Error | null = null

    const useRemoteServer = true

    for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
            const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
            const apiUrl = isLocalhost && !useRemoteServer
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
                const errorMessage = `Failed to save user data: ${response.status} ${response.statusText}`
                console.error(errorMessage)

                // If it's the last attempt, show alert
                if (attempt === maxRetries - 1) {
                    alert('Failed to save user data. Please try again.')
                    return null
                }

                // Otherwise, throw to trigger retry
                throw new Error(errorMessage)
            }

            const data = await response.json()
            return data
        } catch (error) {
            lastError = error as Error
            console.error(`Error saving user data (attempt ${attempt + 1}/${maxRetries}):`, error)

            // If this is not the last attempt, wait before retrying
            if (attempt < maxRetries - 1) {
                // Exponential backoff: 1s, 2s, 4s, 8s
                const backoffMs = Math.pow(2, attempt) * 1000
                console.log(`Retrying in ${backoffMs}ms...`)
                await sleep(backoffMs)
            }
        }
    }

    // If we've exhausted all retries, throw the last error
    throw lastError || new Error('Failed to save user data after multiple attempts')
}