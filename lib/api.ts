

export async function ApiCalls() {

    const BackendUrl = 'http://localhost:3000'

    const data = await fetch(`${BackendUrl}`)

    const { response, error } = data

    if (error) {
        throw new Error("failed to fetch data")
    }

    return response
}