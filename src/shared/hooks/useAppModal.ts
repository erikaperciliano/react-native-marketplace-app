import { Ionicons } from '@expo/vector-icons';
import { useModalStore } from "../store/modal-store";
import { createElement } from 'react';
import { SelectionModel } from '../components/Modals/SelectionModel';

interface SelectionOption { 
    text: string
    onPress: () => void
    icon?: keyof typeof Ionicons.glyphMap
    variant?: 'primary' | 'secondary' | 'danger'
}

export const useAppModal = () => { 
    const { open, close } = useModalStore()

    const showSelection = (config: {
        title: string,
        message?: string,
        options: SelectionOption[]
    }) => { 
        open(createElement(SelectionModel))
    }

    return { showSelection }

}