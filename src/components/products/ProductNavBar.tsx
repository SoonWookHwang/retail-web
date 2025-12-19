export default function ProductNavBar() {
  return (
    <div className="w-full h-12 bg-primary text-primary-foreground flex items-center px-12 gap-4">
      <button className='border-primary-foreground'>☰</button>
      <span className="font-bold">전체 카테고리</span>
      <span>자주구매</span>
      <span>세일중</span>
      <span>베스트</span>
      <span>신상품</span>
    </div>
  )
}
