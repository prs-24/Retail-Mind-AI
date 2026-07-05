export interface TimeSeriesPoint {
  label: string;
  value: number;
}

export interface QueryVolumePoint {
  date: string;
  queries: number;
  uniqueUsers: number;
}

export interface DocumentTypeSlice {
  type: string;
  count: number;
  color: string;
}

export interface EmbeddingBucket {
  bucket: string;
  count: number;
}

export interface TopSource {
  name: string;
  hits: number;
  accuracy: number;
}

export interface LatencyPoint {
  date: string;
  p50: number;
  p95: number;
}

export interface AccuracyPoint {
  date: string;
  accuracy: number;
}
