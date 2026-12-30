import { FlatList } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { HomeHeader } from './components/Header';
import { SearchInput } from './components/SearchInput';
import { ProductCard } from './components/ProductCard';
import { FC } from 'react';
import { useHomeViewModel } from './useHome.viewModel';
import { Footer } from '../Footer';

export const HomeView: FC<ReturnType<typeof useHomeViewModel>> = ({
    products,
    handleEndReached,
    isLoading,
    hasNextPage,
    isFetchingNextPage,
}) => {

    console.log({ hasNextPage, isLoading,isFetchingNextPage })

    return(
        <SafeAreaView edges={['top']} className='flex-1'>
            <FlatList
                data={products}
                renderItem={({ item }) => <ProductCard product={item} />}
                keyExtractor={({ id }) => `product-list-item-${id}`}
                numColumns={2}
                ListFooterComponent={<Footer isLoading={hasNextPage && Boolean(isLoading || isFetchingNextPage)} />}
                onEndReached={handleEndReached}
                columnWrapperStyle={{
                    justifyContent: 'space-between'
                }}
                ListHeaderComponent={() => (
                    <>
                        <HomeHeader />
                        <SearchInput />
                    </>
                )}
                contentContainerClassName='px-[16px] pb-[120px]'
            />
        </SafeAreaView>
    )
}