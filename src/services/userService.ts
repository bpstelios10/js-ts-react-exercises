import type { UserResponse } from "../types/user";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export const userService = {
  // We explicitly type the return value as a Promise holding our UserResponse
  getProfileById: async (userId: number): Promise<UserResponse> => {
    // 1. Fetch hits the server and returns a Promise.
    // 'await' pauses execution here until the network responds.
    const response = await fetch(`${BASE_URL}/users/${userId}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch user with ID: ${userId}`);
    }

    return response.json();
  },
};
