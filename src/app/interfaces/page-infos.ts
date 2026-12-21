export interface IApiPageInfo {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
}

export interface IApiPage<T> {
    info: IApiPageInfo;
    results: T[];
}