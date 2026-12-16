import { useCallback, useState } from 'react'
import * as ImagePicker from 'expo-image-picker'
import { Toast } from 'toastify-react-native'

export const useCamera = (pickerOptions: ImagePicker.ImagePickerOptions) => {
    const [isLoading, setIsLoading] = useState(false)

    const requestCameraPermisson = useCallback(async (): Promise<boolean> => { 
        try {
            const { status } = await ImagePicker.requestCameraPermissionsAsync()
            const currentStatus = status === 'granted'

            if (!currentStatus) {
                Toast.error('Precisamos de permissão para acessar sua câmera', 'top')
            }

            return currentStatus
        } catch (error) { 
            Toast.error('Erro ao solicitar permissões da câmera', 'top')
            return false
        }
    }, [])

    const openCamera = useCallback(async (): Promise<string | null> => { 
        setIsLoading(true)

        try {
            const hasPermission = await requestCameraPermisson()

            if (!hasPermission) return null

            const result = await ImagePicker.launchCameraAsync(pickerOptions)

            if (!result.canceled && result.assets && result.assets.length > 0) {
                Toast.success('Foto selecionada com sucesso!', 'top')

                return result.assets[0].uri
            }

            return null
        } catch (error) {
            Toast.error('Erro ao selecionar a foto', 'top')

            return null
        } finally { 
            setIsLoading(false)
        }
    }, [])

    return {
        requestCameraPermisson,
        isLoading,
        openCamera,
    }
}