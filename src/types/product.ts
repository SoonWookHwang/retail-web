/**
 * 상품 상세 페이지 전용 DTO
 * 서버: ProductResponse (Spring)
 * 용도: /product/$productId
 */
export interface ProductDetailDto {
  id: number;
  name: string;
  price: number;
  description: string;
  brandName: string | null;
  categoryName: string | null;
  stockQuantity: number;
  imageUrls: string[];
  reviewComments: string[];
  liked: boolean;
}
