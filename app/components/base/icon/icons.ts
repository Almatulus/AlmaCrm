import {
  LogOut,
  SettingsOutline,
  LogIn,
  AddOutline,
  CubeOutline,
  SearchOutline,
  ArrowBackOutline,
} from "@vicons/ionicons5";

export type IconName = keyof typeof icons;

export const icons = {
  logout: LogOut,
  settings: SettingsOutline,
  login: LogIn,
  add: AddOutline,
  cube: CubeOutline,
  search: SearchOutline,
  back: ArrowBackOutline,
};
