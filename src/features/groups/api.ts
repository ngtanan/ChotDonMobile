import type { GroupSummary } from '@/lib/api/types';
import { client } from '@/lib/api';

// GET /api/groups/{code} returns {ok,code,name,mode}, or 404 with
// {ok:false,error:"Nhóm không tồn tại"} — which the axios interceptor has
// already turned into a thrown Error carrying that message.
export async function fetchGroup(code: string): Promise<GroupSummary> {
  const response = await client.get(`/api/groups/${code.trim().toUpperCase()}`);
  const { code: resolved, name, mode } = response.data;
  return { code: resolved, name, mode };
}
