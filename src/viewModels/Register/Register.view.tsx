import { FC, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native'
import { useRegisterViewModel } from './useRegister.viewModel'
import { AppInputController } from '../../shared/components/AppInputController';
import { AuthFormHeader } from '../../shared/components/AuthFormHeader';
import { router } from 'expo-router';

export const RegisterView: FC<ReturnType<typeof useRegisterViewModel>> = ({
    onSubmit,
    control
}) => {
    return (
        <View className='flex-1 items-center justify-center'>
            <AuthFormHeader title='Crie sua conta' subTitle='Informe os seus dados pessoais e de acesso' />
            <AppInputController
                control={control}
                name='email'
                label='E-MAIl'
                leftIcon='mail-outline'
            />
          
            <TouchableOpacity  onPress={() => onSubmit()}>
                <Text>Registrar</Text>
            </TouchableOpacity>

            <TouchableOpacity  onPress={() => router.push('/login')}>
                <Text>Login</Text>
            </TouchableOpacity>
        </View>
    )
}