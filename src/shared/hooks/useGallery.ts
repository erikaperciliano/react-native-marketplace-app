import { ImagePickerOptions } from "expo-image-picker";
import { useCallback, useState } from "react";
import * as ImagePicker from 'expo-image-picker'
import { Toast } from "toastify-react-native";

export const useGallery = (pickerOptions:ImagePickerOptions) => {
    const [isLoading, setIsLoading] = useState(false)

    const requestGalleryPermision = useCallback(async () => { 
        try {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()

            const currentStatus = status === 'granted'

            if (!currentStatus) { 
                Toast.error('Precisamos da permissão para acessar suas fotos', 'top')
            }

            return currentStatus
        } catch (error) { 
            Toast.error('Erro ao solicitar permissões da câmera', 'top')
            return false
        }
    }, [])

    const openGallery = useCallback(async (): Promise<string | null> => { 
        setIsLoading(true)

        try {
            const hasPermission = await requestGalleryPermision()

            if (!hasPermission) return null
            const result = await ImagePicker.launchImageLibraryAsync(pickerOptions)

            if (!result.canceled && result.assets && result.assets.length > 0) { 
                return result.assets[0].uri
            }

            return null
        } catch (error) {
            return null
        } finally { 
            setIsLoading(false)
        }
    },[])

    return {
        openGallery, 
        isLoading,
    }
}