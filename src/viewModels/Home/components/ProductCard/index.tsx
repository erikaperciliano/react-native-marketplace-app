import { ProductCardView } from "./ProductCard.view";
import { ProductInterface } from "../../../../shared/interfaces/product";
import { FC } from "react";
import { useProductCardViewModel } from "./useProductCard.viewModel";

interface ProductCardParams { 
    product: ProductInterface
}

export const ProductCard: FC<ProductCardParams> = (props) => { 
    const viewModel = useProductCardViewModel(props)

    return (
        <ProductCardView {...viewModel} />
    )
}