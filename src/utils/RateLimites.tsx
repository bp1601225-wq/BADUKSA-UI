
import { useEffect, useState } from "react";

export function useRateLimit() {
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown]);

  const handleRateLimit = (error: any) => {
    if (error.response?.status === 429) {
      const retryAfter = Number(error.response.headers?.["retry-after"]);

      setCountdown(retryAfter > 0 ? retryAfter : 15 * 60);
    }
  };

  const formatTime = () => {
    const minutes = Math.floor(countdown / 60);
    const seconds = countdown % 60;

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  return {
    countdown,
    handleRateLimit,
    formatTime,
  };
}
