import { Dimensions, DimensionValue } from "react-native";
import { colors } from "./colors";

function createBgShades(colorShades: Record<number, string>) {
  const bg: Record<number, { backgroundColor: string }> = {};
  Object.entries(colorShades).forEach(([key, value]) => {
    bg[+key] = { backgroundColor: value };
  });
  return bg;
}

function createFgShades(colorShades: Record<number, string>) {
  const fg: Record<number, { color: string }> = {};
  Object.entries(colorShades).forEach(([key, value]) => {
    fg[+key] = { color: value };
  });
  return fg;
}

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

export const st = {
      screenHeight,
  screenWidth,

  radius: {
    sm: { borderRadius: 4 },
    md: { borderRadius: 8 },
    lg: { borderRadius: 16 },
    full: { borderRadius: 999 },
    custum: (value: number) => ({ borderRadius: value }),
    bottom: (value: number) => ({
      borderBottomLeftRadius: value,
      borderBottomRightRadius: value,
    }),
  },

  spacing: {
p: (v: number) => ({ padding: v }),
  px: (v: number) => ({ paddingHorizontal: v }),
  py: (v: number) => ({ paddingVertical: v }),
  pt: (v: number) => ({ paddingTop: v }),
  pb: (v: number) => ({ paddingBottom: v }),
  pl: (v: number) => ({ paddingLeft: v }),
  pr: (v: number) => ({ paddingRight: v }),

  // Margin
  m: (v: number) => ({ margin: v }),
  mx: (v: number) => ({ marginHorizontal: v }),
  my: (v: number) => ({ marginVertical: v }),
  mt: (v: number) => ({ marginTop: v }),
  mb: (v: number) => ({ marginBottom: v }),
  ml: (v: number) => ({ marginLeft: v }),
  mr: (v: number) => ({ marginRight: v }),  },

  flex: {
    center: {
      justifyContent: "center" as const,
      alignItems: "center" as const,
    },
    rowCenter: {
      flexDirection: "row" as const,
      justifyContent: "center" as const,
      alignItems: "center" as const,
    },
    between: {
      justifyContent: "space-between" as const,
      alignItems: "center" as const,
    },
     row: { flexDirection: "row" as const },
    col: { flexDirection: "column" as const },

    full: { flex: 1 },
    none: { flex: 0 },
    custom: (value: number): { flex: number } => ({ flex: value }),

    justify: {
      start: { justifyContent: "flex-start" as const },
      center: { justifyContent: "center" as const },
      end: { justifyContent: "flex-end" as const },
      between: { justifyContent: "space-between" as const },
      around: { justifyContent: "space-around" as const },
      evenly: { justifyContent: "space-evenly" as const },
    },

    items: {
      start: { alignItems: "flex-start" as const },
      center: { alignItems: "center" as const },
      end: { alignItems: "flex-end" as const },
      stretch: { alignItems: "stretch" as const },
    },

    self: {
      start: { alignSelf: "flex-start" as const },
      center: { alignSelf: "center" as const },
      end: { alignSelf: "flex-end" as const },
      stretch: { alignSelf: "stretch" as const },
    },

    grow: { flexGrow: 1 },
    shrink: { flexShrink: 1 },

    wrap: { flexWrap: "wrap" as const },
    nowrap: { flexWrap: "nowrap" as const },
  },
  bg: {
    primary: createBgShades(colors.primary),

    danger: { backgroundColor: colors.danger },
    success: { backgroundColor: colors.success },
    white: { backgroundColor: colors.white },
    black: { backgroundColor: colors.black },
  },
   fg: {
    primary: createFgShades(colors.primary),
    danger: { color: colors.danger },
    success: { color: colors.success },
        white: { color: colors.white },
    black: { color: colors.black },

  },

 fontWeight: {
  regular: { fontWeight: 'normal' as const },
  medium: { fontWeight: '500' as const },
  bold: { fontWeight: 'bold' as const },
  custom: (weight: string) => ({ fontWeight: weight }),
},

  size: (w: number, h?: number) => ({
    width: w,
    height: h ?? w,
  }),

     h: (value?: number): { height: DimensionValue } => ({
    height: value ?? screenHeight,
  }),

  hScreen: { height: screenHeight },
  wScreen: { height: screenWidth },

  screenWithSubs: (subtract: number): { height: DimensionValue } => ({
    height: screenHeight - subtract,
  }),


  w: (value: number): { width: number } => ({
    width: value,
  }),
  fontSize: {
  xs: { fontSize: 10 },
  sm: { fontSize: 12 },
  md: { fontSize: 14 },
  lg: { fontSize: 18 },
  xl: { fontSize: 24 },
  xxl: { fontSize: 30 },
  huge: { fontSize: 40 },
  custom: (size: number) => ({ fontSize: size }),
},
fontFamily: {
  careem: { fontFamily: 'Careem' }, 
  custom: (name: string) => ({ fontFamily: name }),
},

grid: {
  // container styles
 container: {
  flexDirection: 'row' as const,
  flexWrap: 'wrap' as const,
  justifyContent: 'space-between' as const,   // توزيع المسافة بين العناصر
  alignItems: 'center' as const,               // محاذاة عمودية وسط
},
  
  // توليد عدد الأعمدة مثل tailwind (grid-cols-1 إلى grid-cols-6 مثلا)
  cols: (count: number) => {
    const percent = 100 / count;
    return {
      width: `${percent}%` as `${number}%`,
    };
  },

  // span عدد الأعمدة التي يشغلها العنصر
  colSpan: (span: number, total: number) => {
    const percent = (100 * span) / total;
    return {
      width: `${percent}%` as `${number}%`,
    };
  },
},

};
