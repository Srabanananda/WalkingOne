interface LoginParams {
    username: string;
    password: string;
}

interface LoginResponse {
    token?: string;
    user?: any;
    success: boolean;
    message?: string;
}

export const Login = async (params: LoginParams): Promise<LoginResponse> => {
    try {
        const response = await fetch('https://your-api-endpoint.com/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(params),
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        throw error;
    }
};