import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { registerSchema, RegisterFormData } from './register.schema'
import { useRegisterMutation } from '../../shared/queries/auth/use-register.mutation'
import { useUserStore } from '../../shared/store/user-store';
import { useImage } from '../../shared/hooks/useImage';
import { useState } from 'react';
import { CameraType } from 'expo-image-picker';


export const useRegisterViewModel = () => {
    const userRegisterMutation = useRegisterMutation()
    const { setSession } = useUserStore()
    const [avatarUri, setAvatarUri] = useState<string | null>(null)

    const { handleSelectImage } = useImage({
        callback: setAvatarUri, 
        cameraType: CameraType.front,
    })

    const handleSelectAvatar = async () => { 
        await handleSelectImage()
    }


    const { control, handleSubmit, formState: { errors }, } = useForm<RegisterFormData>({
        resolver: yupResolver(registerSchema),
        defaultValues: {
            phone: '',
            confirmPassword: '',
            email: '',
            name: '',
        }
    })

    const onSubmit = handleSubmit(async(userData) => {
        const { confirmPassword, ...registerData } = userData
        const mutationResponse = await userRegisterMutation.mutateAsync(registerData)

        
        setSession({
            refreshToken: mutationResponse.refreshToken,
            token: mutationResponse.token,
            user: mutationResponse.user,
        })
    })

    console.log('estado atual na store:', useUserStore.getState().user)


    return {
        control,
        errors,
        onSubmit,
        handleSelectAvatar,
        avatarUri,
    }
}