import ProductSection from '../products/ProductSection'

export default function CategorySections({categorySections}) {
    return (
        <>
            {categorySections.map((section)=>
                <ProductSection key={section.categoryId} title={section.categoryName} products={section.products} categoryId={section.categoryId} />
            )}
        </>
    )
}
