/* eslint-disable unicorn/filename-case */
import { useQuery } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";
import { MOCK_PLATFORM_USERS } from "@/modules/committee/_mock/participants";

/** Platform user available to be invited as a committee participant. */
export interface User {
  id: number;
  Email: string;
  Name: string;
  LastName: string;
}

interface QueryParams {
  limit: number;
  start: number;
  query: string;
}

const handleQuery = async ({ limit, start, query }: QueryParams) => {
  const normalized = query.trim().toLowerCase();

  const matching = MOCK_PLATFORM_USERS.filter(
    (user) =>
      !normalized ||
      user.name.toLowerCase().includes(normalized) ||
      user.email.toLowerCase().includes(normalized)
  ).map<User>((user) => {
    const [firstName, ...rest] = user.name.split(" ");
    return {
      id: user.id,
      Email: user.email,
      Name: firstName,
      LastName: rest.join(" "),
    };
  });

  return mockDelay(
    { Users: matching.slice(start, start + limit), Count: matching.length },
    300
  );
};

/** Searches platform users available to invite as committee participants. */
export function useGetUsers(params: QueryParams) {
  const getUsers = useQuery({
    queryKey: ["users", params],
    queryFn: () => handleQuery(params),
    refetchOnWindowFocus: false,
    retry: 0,
  });

  return { getUsers };
}
