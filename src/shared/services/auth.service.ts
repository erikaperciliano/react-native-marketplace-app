import { baseURL, marketPlaceApiClient } from "../api/market-place";
import { AuthResponse } from "../interfaces/http/auth-response";
import { LoginHttpParams } from "../interfaces/http/login";
import { RegisterHttpParams } from "../interfaces/http/register";
import { UploadAvatarResponse } from "../interfaces/http/upload-avatar";

export const register = async(userDate: RegisterHttpParams) => {
    const { data } = await marketPlaceApiClient.post<AuthResponse>(
        '/auth/register',
        userDate,
    )

    return data
}

export const login = async (userData: LoginHttpParams) => { 
    const { data } = await marketPlaceApiClient.post<AuthResponse>(
        '/auth/login',
        userData
    )

    return data
}

export const uploadAvatar = async(avatarUri: string) => {
    const formData = new FormData()

    formData.append('avatar', {
        uri: avatarUri,
        type: 'image/jpeg',
        name: 'avatar.jpeg',
    } as unknown as Blob)

    const { data } = await marketPlaceApiClient.post<UploadAvatarResponse>('/user/avatar')

    data.url = `${baseURL}${data.url}`

    return data
}