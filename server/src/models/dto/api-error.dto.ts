export type ApiFieldError = {
  field: string;
  message: string;
};

export type ApiFatalError = {
  row: number;
  column: string;
  message: string;
};

export type ApiWarning = {
  row: number;
  column: string;
  message: string;
};

export type ApiErrorDetails = {
  fields?: ApiFieldError[];
  fatalErrors?: ApiFatalError[];
  warnings?: ApiWarning[];
};

export type ApiErrorResponse = {
  code: string;
  message: string;
  details?: ApiErrorDetails;
};
