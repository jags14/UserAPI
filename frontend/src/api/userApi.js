const USERS_BASE = '/api/v1/users';

export async function parseResponse(response){
    const data = await response.json().catch(() => {});
    if(!response.ok){
        throw new Error(data.message || 'Something went wrong');
    }
    return data;
}

export async function signup({username, email, age, password, role}){
    const response = await fetch(`${USERS_BASE}/signup`, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({username, email, age, password, role})
    });
    // console.log(`Signup response: `, parseResponse(response));
    return parseResponse(response);
}

export async function login({email, password}){
    const response = await fetch(`${USERS_BASE}/login`, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({email, password})
    });
    // console.log(`parsed response object: `, parseResponse(response));
    return parseResponse(response)
}
