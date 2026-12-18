import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { registerSchema, RegisterFormData } from './register.schema'
import { useRegisterMutation } from '../../shared/queries/auth/use-register.mutation'
import { useUserStore } from '../../shared/store/user-store';
import { useImage } from '../../shared/hooks/useImage';
import { useState } from 'react';
import { CameraType } from 'expo-image-picker';
import { useUploadAvatarMutation } from '../../shared/queries/auth/use-upload.avatar.mutation';


export const useRegisterViewModel = () => {
    const { setSession, updateUser } = useUserStore()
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

    const uploadAvatarMutation = useUploadAvatarMutation()

    const userRegisterMutation = useRegisterMutation({
        onSuccess: async () => { 
            if (avatarUri) { 
                const { url } = await uploadAvatarMutation.mutateAsync(avatarUri)
                console.log({url})
                updateUser({ avatarUrl: url })
            }
        }
    })

    const onSubmit = handleSubmit(async(userData) => {
        const { confirmPassword, ...registerData } = userData
        await userRegisterMutation.mutateAsync(registerData)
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