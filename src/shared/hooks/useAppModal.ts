import { Ionicons } from '@expo/vector-icons';
import { useModalStore } from "../store/modal-store";
import { createElement } from 'react';
import { SelectionModel, SelectionModelProps } from '../components/Modals/SelectionModel';

export interface SelectionOption { 
    text: string
    onPress: () => void
    icon?: keyof typeof Ionicons.glyphMap
    variant?: 'primary' | 'secondary' | 'danger'
}

export const useAppModal = () => { 
    const { open, close } = useModalStore()

    const showSelection = ({
        options,
        title,
        message,
    }: {
        title: string,
        message?: string,
        options: SelectionOption[]
    }) => { 
        open(
            createElement(SelectionModel, {
                options,
                title,
                message,
            } satisfies SelectionModelProps))
    }

    return { showSelection }

}