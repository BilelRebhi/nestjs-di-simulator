const API_URL = 'http://localhost:3000';

export interface SystemResponse {
  cpu: number;
  disk: string;
}

export const runSystemBoot = async (): Promise<SystemResponse> => {
  const response = await fetch(`${API_URL}/computer`);
  if (!response.ok) {
    throw new Error('System failure: Connection to hardware lost.');
  }
  return response.json();
};
