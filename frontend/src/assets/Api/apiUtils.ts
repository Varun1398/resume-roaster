import { apiClient, refreshClient, roastClient } from "./Client";

export interface RoastResponse {
  id: string,
  status: string,
  status_code: number,
  data: { roast: Roast }
}

export interface Roast {
  careerStatus: string,
  categories: RoastCategory[],
  jobTitle: string,
  name: string,
  roastScore: string,
  summary: string,
  survivalTip: string
}

export interface RoastCategory {
  skill: string,
  score: number,
  skillRoast: string
}

export interface GetCount {
  status: string,
  status_code: number,
  roastCount: number,
  recentRoast: RecentRoast[]
}

export interface RecentRoast {
  id: string,
  jobTitle: string,
  roastScore: string,
  careerStatus: string,
  survivalTip: string,
  experience: number
}

export interface LoginResponse {
  userData: UserData,
  accessToken: string
}

export interface UserData {
  name: string
  userId: string
  email: string
}

export interface LoginReqData {
  email: string
  password: string
}

export interface SignupReqData {
  name: string
  email: string
  password: string
}

export interface SignupUserData {
  id: string
  name: string
  email: string
  createdAt: string;
  updatedAt: string;
}

export interface SignUpResponse {
  userData: SignupUserData
  accessToken: string

}

export const uploadResumeApi = async (formData: FormData): Promise<RoastResponse> => {
  const response = await roastClient.post<RoastResponse>("resume/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const getCountAndRecentRoastApi = async (): Promise<GetCount> => {
  const response = await roastClient.get<GetCount>("/getCountAndRecentRoast", {
    headers: { "Content-Type": "application/json" },
  });
  return response.data;
};

export const getRoastById = async (roastId: string): Promise<RoastResponse> => {
  const response = await roastClient.get<RoastResponse>(`/roast/${roastId}`, {
    headers: { "Content-Type": "application/json" },
  });

  return response.data;
};

export const login = async (loginReqData: LoginReqData): Promise<LoginResponse> => {
  const response = await apiClient.post<LoginResponse>("authorization/login", loginReqData, {
    headers: { "Content-Type": "application/json" },
  })
  return response.data
}
export const signup = async (signUpReqData: SignupReqData): Promise<SignUpResponse> => {
  const response = await apiClient.post<SignUpResponse>("authorization/signup", signUpReqData)
  return response.data
}

export const refresh = async () => {
  const response = await refreshClient.post("authorization/refresh")
  return response.data
}
export const me = async () => {
  const response = await apiClient.get("authorization/me")
  return response.data
}
export const logout = async () => {
  const response = await refreshClient.post("authorization/logout")
  return response.data
}