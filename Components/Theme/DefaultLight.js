import {colors, radius, fontSize, fontFamily} from '../Constants/index';
const DEFAULT_LIGHT_COLOR_THEME = {
  primaryColor: colors.DarkBlue,
  backgroundColor: colors.DarkWhite,
  cartColor: colors.navyBlue,
  textOrange: colors.orangecolor,
  textBlack: colors.black,
  textWhite: colors.DarkWhite,
  textRed: colors.Red,
  textBlue: colors.DarkBlue,
  textGreen: colors.green,
  pdfBackground: colors.shadowRed,
  avatarColor: colors.Dark_Off_White,
  opacityBlue: colors.opacityBlue,
  darkGreen: colors.darkGreen,
  mcqGreen: colors.lightGreen,
  lightRed: colors.lightRed,
  ChatReq: colors.graycolor,
};
const FONT_FAMILY = {
  regular: fontFamily.regluar,
  bold: fontFamily.bold,
  medium: fontFamily.medium,
  semiBold: fontFamily.semiBold,
};
const FONT_SIZE = {
  xSmall: fontSize.extraSmall,
  small: fontSize.small,
  statusSize: fontSize.statusSize,
  medium: fontSize.medium,
  large: fontSize.large,
  xLarge: fontSize.extraLarge,
};

const BORDER_RADIUS = {
  radius1: radius.radius1, //5
  radius2: radius.radius2, //10
  radius3: radius.radius3, //15
  radius4: radius.radius4, //20
  radius5: radius.radius5, //90
};
export const DEFAULT_LIGHT_THEME_ID = 'default-light';

export const DEFAULT_LIGHT_THEME = {
  id: DEFAULT_LIGHT_THEME_ID,
  color: DEFAULT_LIGHT_COLOR_THEME,
  family: FONT_FAMILY,
  radius: BORDER_RADIUS,
  size: FONT_SIZE,
};
