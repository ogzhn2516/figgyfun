export type Role = "USER" | "ADMIN";

export type SelectedOption = {
  type: "STYLE" | "SIZE" | "FINISH" | "BASE" | "ADDON";
  name: string;
  priceDelta: number;
};
