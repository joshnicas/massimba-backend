export interface ApiSuccessResponse<T> {
    success: true;
    message: string;
    data: T;
    timestamp: string;
}
export interface ApiErrorResponse {
    success: false;
    statusCode: number;
    message: string | string[];
    error: string;
    path: string;
    timestamp: string;
    details?: unknown;
}
