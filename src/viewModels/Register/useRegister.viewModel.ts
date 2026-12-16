import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { registerSchema, RegisterFormData } from './register.schema'
import { useRegisterMutation } from '../../shared/queries/auth/use-register.mutation'
import { useUserStore } from '../../shared/store/user-store';
import { useAppModal } from '../../shared/hooks/useAppModal';
import { useCamera } from '../../shared/hooks/useCamera';
import { useGallery } from '../../shared/hooks/useGallery';

export const useRegisterViewModel = () => {
    const userRegisterMutation = useRegisterMutation()
    const { setSession, user } = useUserStore()
    const modals = useAppModal()
    const { openCamera } = useCamera({})
    const { openGallery } = useGallery({})

    const handleSelectAvatar = () => { 
        modals.showSelection({
            title: 'Selecionar foto',
            message: 'Escolha uma opção:',
            options: [
                {
                    text: 'Galeria',
                    icon: 'images',
                    variant: 'primary',
                    onPress: async () => {
                        const imageUri = await openGallery()
                       console.log(imageUri)
                    },
                },
                 {
                    text: 'Câmera',
                    icon: 'camera',
                    variant: 'primary',
                    onPress: openCamera,
                }
            ]
        })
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
    }
}