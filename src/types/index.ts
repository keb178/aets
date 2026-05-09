// ─── API 通用响应类型 ──────────────────────────────────────────
export interface ApiResponse<T> {
  data: T;
  error?: string;
  pagination?: PaginationInfo;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// ─── 查询参数 ──────────────────────────────────────────────────
export interface ListQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface EventQueryParams extends ListQueryParams {
  eventType?: string;
  tagId?: string;
  entityId?: string;
  yearFrom?: number;
  yearTo?: number;
  importanceMin?: number;
  status?: string;
}

export interface NewsQueryParams extends ListQueryParams {
  category?: string;
  sourcePlatform?: string;
  dateFrom?: string;
  dateTo?: string;
  isReviewed?: boolean;
}

export interface SearchQueryParams {
  q: string;
  type?: string; // event, news, entity, all
  page?: number;
  limit?: number;
}
