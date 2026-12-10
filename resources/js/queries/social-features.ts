import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import Axios from "@/lib/axios"

export type SocialFeature = "stories" | "chats"

export type SocialFeatures = Record<SocialFeature, boolean>

const SOCIAL_FEATURES_KEY = ["social-features"]

/** Which of stories and chats an admin has left switched on. */
export function useSocialFeatures() {
	return useQuery({
		queryKey: SOCIAL_FEATURES_KEY,
		queryFn: () =>
			Axios.get<{ data: SocialFeatures }>("api/social-features").then(
				(res) => res.data.data
			),
		staleTime: 5 * 60_000,
	})
}

/**
 * Whether a feature is on. Both are on until an admin turns them off, so
 * they're treated as on while the switches load.
 */
export function useSocialFeatureEnabled(feature: SocialFeature): boolean {
	const { data } = useSocialFeatures()

	return data?.[feature] ?? true
}

export function useToggleSocialFeature() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (change: Partial<SocialFeatures>) =>
			Axios.put<{ message: string; data: SocialFeatures }>(
				"api/admin/social-features",
				change
			).then((res) => res.data),
		onSuccess: (response) => {
			queryClient.setQueryData(SOCIAL_FEATURES_KEY, response.data)
		},
	})
}
