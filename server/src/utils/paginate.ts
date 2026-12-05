import { ApiError } from "./api-error.js";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

type FindManyOptions = {
  skip: number;
  take: number;
};

type PaginateOptions<T> = {
  page?: number;
  limit?: number;
  maxLimit?: number;
  findMany: (options: FindManyOptions) => Promise<T[]>;
  count: () => Promise<number>;
};

export type PaginatedResult<T> = {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
};

export const paginate = async <T>({
  page = DEFAULT_PAGE,
  limit = DEFAULT_LIMIT,
  maxLimit = MAX_LIMIT,
  findMany,
  count,
}: PaginateOptions<T>): Promise<PaginatedResult<T>> => {
  if (!Number.isSafeInteger(page) || page < 1) {
    throw new ApiError(400, "Page must be a positive integer.");
  }

  if (!Number.isSafeInteger(limit) || limit < 1) {
    throw new ApiError(400, "Limit must be a positive integer.");
  }

  if (!Number.isSafeInteger(maxLimit) || maxLimit < 1) {
    throw new ApiError(400, "Maximum limit must be a positive integer.");
  }

  const safeLimit = Math.min(limit, maxLimit);
  const skip = (page - 1) * safeLimit;
  if (!Number.isSafeInteger(skip)) {
    throw new ApiError(400, "Page is too large.");
  }

  const [data, total] = await Promise.all([findMany({ skip, take: safeLimit }), count()]);
  const totalPages = Math.ceil(total / safeLimit);

  return {
    data,
    pagination: {
      page,
      limit: safeLimit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
};
