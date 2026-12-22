import api from './api';

// Subscriber API used by the screens:
// GET    /subs
// GET    /subs/{id}
// GET    /subs/search?keyword=
// POST   /subs
// PUT    /subs
// DELETE /subs/{id}

export async function getSubscribers(sortField) {
  const response = await api.get('/subs', {
    params: sortField ? { sort: sortField } : undefined,
  });
  return response.data;
}

export async function getSubscriberById(id) {
  const response = await api.get(`/subs/${encodeURIComponent(id)}`);
  return response.data;
}

export async function searchSubscribers(keyword) {
  const response = await api.get('/subs/search', {
    params: { keyword },
  });
  return response.data;
}

export async function createSubscriber(subscriber) {
  const response = await api.post('/subs', {
    name: subscriber.name,
    email: subscriber.email,
    phone: subscriber.phone,
    plan: subscriber.plan,
  });
  return response.data;
}

export async function updateSubscriber(subscriber) {
  const response = await api.put('/subs', {
    id: subscriber.id,
    name: subscriber.name,
    email: subscriber.email,
    phone: subscriber.phone,
    plan: subscriber.plan,
  });
  return response.data;
}

export async function deleteSubscriber(id) {
  // This endpoint returns an empty body. Do not try to read subscriber JSON from it.
  await api.delete(`/subs/${encodeURIComponent(id)}`);
}

export function getErrorMessage(error) {
  if (error?.response) {
    const status = error.response.status;
    const data = error.response.data;
    const serverMessage =
      typeof data === 'string' ? data : data?.message || data?.error;

    if (status === 400) {
      return serverMessage || 'Invalid request. Check the details and try again.';
    }
    if (status === 404) {
      return serverMessage || 'Subscriber not found.';
    }
    if (status === 500) {
      return 'Internal server error. Please try again later.';
    }
    return serverMessage || `Request failed with status ${status}.`;
  }

  if (error?.message && error.message !== 'Network Error') {
    return error.message;
  }

  return 'Network error. Make sure the backend is running and VITE_API_BASE_URL is correct.';
}
