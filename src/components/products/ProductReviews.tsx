interface Props {
    reviews: string[]
}

export function ProductReviews({ reviews }: Props) {
    if (reviews.length === 0) {
        return <div className="text-muted-foreground">리뷰가 없습니다.</div>
    }

    return (
        <section className="space-y-2">
            <h2 className="text-lg font-semibold">리뷰</h2>
            <ul className="space-y-1">
                {reviews.map((review, idx) => (
                    <li key={idx} className="border-b pb-2">
                        {review}
                    </li>
                ))}
            </ul>
        </section>
    )
}
