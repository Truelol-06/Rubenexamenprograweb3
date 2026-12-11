export interface Category {
    id: string;
    name: string;
    description?: string;
}
export interface Categorylist {
    categories: Category[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}