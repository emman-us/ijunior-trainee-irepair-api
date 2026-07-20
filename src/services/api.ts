import axios from 'axios';

const apiToken = '6fefcd11-ad51-4e1f-9ddb-8416c9e4a411';

export const api = axios.create({
  baseURL: 'https://trainee.fidelis.workers.dev/api',
  headers: {
    Authorization: `Bearer ${apiToken}`,
    'Content-Type': 'application/json',
  },
});
