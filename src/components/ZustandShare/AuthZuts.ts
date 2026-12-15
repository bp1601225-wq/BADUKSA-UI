
import { create } from "zustand";
import { authClient } from "../../Authentication/auth-client";
import type { UserType } from "../../GlobalTypes";
import { handleAxiosError } from "../configuration/API";

type AuthType = {
  CurrentUser: UserType | null;
  Login: (email: string, password: string) => Promise<void>;
  GetSession: () => Promise<void>;
  Logout: () => Promise<void>;
};

export const useAuthStore = create<AuthType>((set) => ({
  CurrentUser: null,

  Login: async (email, password) => {
    try {

   
   const { error } = await authClient.signIn.email({
      email,
      password,
    });

    if (error) {
      throw new Error(error.message);
    }

    const { data: session, error: sessionError } =
      await authClient.getSession();

    if (sessionError || !session) {
      throw new Error("Unable to retrieve session.");
    }

    set({
      CurrentUser: session.user as UserType,
    });
   
   
    } catch (error) {
      handleAxiosError(error)
    }
   
   
    
  },

  GetSession: async () => {

    try {
 const { data: session } = await authClient.getSession();

    set({
      CurrentUser: session?.user
        ? (session.user as UserType)
        : null,
    });
    } catch (error) {
      handleAxiosError(error)
    }
   
  },

  Logout: async () => {
    await authClient.signOut();

    set({
      CurrentUser: null,
    });
  },
}));
