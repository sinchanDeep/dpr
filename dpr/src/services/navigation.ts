import { router } from "expo-router";
import { Linking } from "react-native";

export type Action =
  | { type: "details"; id: number | string }
  | { type: "player"; id: number | string }
  | { type: "url"; url: string }
  | { type: "back" };

export function navigate(action: Action) {
  switch (action.type) {
    case "details":
      router.push({
        pathname: "/DetailsPage/DetailPage",
        params: { id: String(action.id) },
      });
      return;

    case "player":
      router.push({
        pathname: "/player/VideoPlayer",
        params: { id: String(action.id) },
      });
      return;

    case "url":
      void Linking.openURL(action.url);
      return;

    case "back":
      if (router.canGoBack()) {
        router.back();
      } 
      else {
        router.replace("/");
      }
      return;

    default:
      return;
  }
}