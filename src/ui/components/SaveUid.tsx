"use client";

import { useEffect } from "react";

export function SaveUid({ uid }: { uid?: string }) {
	useEffect(() => {
		if (uid) {
			localStorage.setItem("uid", uid);
		}
	}, [uid]);
	return null;
}
