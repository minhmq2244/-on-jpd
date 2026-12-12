// Bản local: tiến độ lưu bằng localStorage, không cần server của Muse.
// Giữ nguyên tên hàm và hình dạng dữ liệu như bản gốc (server SQLite),
// nên App.tsx không cần sửa gì: getProgress trả về { items: [{key, state}] },
// setProgress lưu một trạng thái dưới key của nó.
//
// Các key được lưu (giống hệt bản web):
//   - flashcard:on-tap-bai-<n>:<wordId> -> "known" | "unknown"
//   - setting:furigana                 -> "on" | "off"
//   - setting:flashcard                -> JSON tùy chọn panel "Tùy chỉnh thẻ"
//   - setting:voice                    -> JSON cài đặt "Giọng đọc" (file thu sẵn
//     hay giọng máy, giọng đã ghim cho từng vai, tốc độ mặc định 0.9)
//   - reading:<readingId>              -> JSON {"best","total"} điểm cao nhất
//     của từng bài đọc hiểu

const KEY = "on-jpd133-progress-v1";

export interface ProgressItem {
  key: string;
  state: string;
}

export interface ProgressResponse {
  items: ProgressItem[];
}

function load(): Record<string, string> {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, string>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function save(data: Record<string, string>) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Bộ nhớ trình duyệt đầy / bị chặn: app vẫn chạy, chỉ không lưu được.
  }
}

export const api = {
  async getProgress(_args: Record<string, never>): Promise<ProgressResponse> {
    const data = load();
    return {
      items: Object.entries(data).map(([key, state]) => ({ key, state })),
    };
  },

  async setProgress(args: {
    key: string;
    state: string;
  }): Promise<{ ok: true }> {
    const data = load();
    data[args.key] = args.state;
    save(data);
    return { ok: true };
  },
};
