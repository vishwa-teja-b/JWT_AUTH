import axios from 'axios';

// CREATING A CUSTOMIZED AXIOS INSTANCE

const api = axios.create({
    baseURL: 'http://localhost:8080/api/v1',
});

// REQUEST INTERCEPTOR : ADD THE ACCESS TOKEN TO EVERY REQUEST

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem(`access_token`);

        if(token){
            config.headers['Authorization'] = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// RESPONSE INTERCEPTOR : HANDLE EXPIRED ACCESS TOKENS

api.interceptors.response.use(
    (response) =>{
        return response;
    }
    ,
    async (error) => {
        const originalRequest = error.config;

        // if the error is 401 and we haven't retried yet
        if(error.response.status === 401 && !originalRequest._retry){
            originalRequest._retry = true;

            try{
                const refreshToken = localStorage.getItem('refresh_token');

                const response = await axios.post('http://localhost:3000/api/v1/public/auth/refresh-token', {refreshToken})

                const newAccessToken = response.data.accessToken;

                localStorage.setItem('access_token', newAccessToken);

                originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;

                return api(originalRequest);
            
            }
            catch( refreshError){
                console.error('Refresh token failed. Redirecting to login.', refreshError);

                // Optionally, you can clear tokens and redirect to login page here
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                window.location.href = '/login';

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;