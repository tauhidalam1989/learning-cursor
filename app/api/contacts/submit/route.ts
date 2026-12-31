import { proxyToBackend } from '@/lib/apiProxy';

export async function POST(request: Request) {
  return proxyToBackend(request, '/api/contacts/submit');
}
