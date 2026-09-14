import { AxiosError, AxiosResponse } from "axios";
import { useEffect, useState } from "react";

import { UNAUTHORIZE_ERROR_MESSAGE, UNAUTHORIZED_ERROR_STATUS } from "@/constants/error";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import axiosInstance from "@/helpers/axiosInstance";

interface UseApiProps {
  url: string;
  options?: Record<string, unknown>;
  autoStart?: boolean;
  onError?: (error: AxiosError) => void;
}

interface UseApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: AxiosError | null;
  refetch: () => void;
  onError?: (error: AxiosError) => void;
}

function useApi<T>({
  url,
  options = {},
  autoStart = true,
  onError,
}: UseApiProps): UseApiResponse<T> {
  const { signOut } = useAuth();
  const { showToast } = useToast();

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<AxiosError | null>(null);

  const fetchData = async () => {
    try {
      const response: AxiosResponse<T> = await axiosInstance.get(url, options);
      setData(response.data);
    } catch (err: unknown) {
      setError(err as AxiosError);
    } finally {
      setLoading(false);
    }
  };

  const refetch = () => {
    setLoading(true);
    setError(null);
    fetchData();
  };

  useEffect(() => {
    onError?.(error as AxiosError);
    if (error?.status === UNAUTHORIZED_ERROR_STATUS) {
      showToast(UNAUTHORIZE_ERROR_MESSAGE);
      signOut();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error]);

  useEffect(() => {
    if (url && options && autoStart) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { data, loading, error, refetch, onError };
}
export default useApi;
