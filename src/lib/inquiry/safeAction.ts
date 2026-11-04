/**
 * 包住 server action：網路斷線、部署後 action 失效、body 太大等原因讓 action reject 時，
 * 不要讓錯誤丟到 error boundary（整頁崩潰），改回傳 error 狀態並保留使用者填的內容。
 */
export function withFailureFallback<S extends { status: string; values?: Record<string, string> }>(
  action: (prev: S, formData: FormData) => Promise<S>,
  fields: readonly string[],
): (prev: S, formData: FormData) => Promise<S> {
  return async (prev, formData) => {
    try {
      return await action(prev, formData);
    } catch {
      const values: Record<string, string> = {};
      for (const f of fields) {
        const v = formData.get(f);
        if (typeof v === "string") values[f] = v;
      }
      return { ...prev, status: "error", values, errors: undefined } as S;
    }
  };
}
