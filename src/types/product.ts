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

/**
 * 상품 리뷰 인터페이스 (Phase 1에서 사용 예정)
 */
export interface Review {
  id?: number; // 선택적: 고유 식별자
  content: string; // 리뷰 내용
  author?: string; // 작성자 (선택적)
  rating?: number; // 별점 (1-5, 선택적)
  date?: string; // 작성일 (ISO 8601, 선택적)
}
