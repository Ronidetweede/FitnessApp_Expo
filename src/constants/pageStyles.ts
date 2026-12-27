import { StyleSheet } from "react-native";

export const pageStyles = StyleSheet.create({
  screen: {
    flex: 1,
    width: "100%",
    maxWidth: 680,
    alignSelf: "center",
    backgroundColor: "#141416",
    paddingHorizontal: 16,
  },
  tab: {
    paddingTop: 70,
  },
  detail: {
    paddingTop: 16,
  },
  stacked: { gap: 16 },
  content: {
    gap: 16,
    paddingBottom: 110,
  },
  header: {
    gap: 4,
    paddingBottom: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#2C2C31",
  },
  title: {
    color: "#F5F5F7",
    fontSize: 26,
    lineHeight: 32,
    fontWeight: "700",
    letterSpacing: -0.6,
  },
  subtitle: {
    color: "#A1A1AA",
    fontSize: 15,
    lineHeight: 21,
  },
  detailTitle: {
    color: "#F5F5F7",
    fontSize: 23,
    lineHeight: 30,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
});
