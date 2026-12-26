/** Variantes visuales de un botón. */
export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost-danger";

const BUTTON_BASE =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-boton border font-semibold whitespace-nowrap transition-[background-color,border-color] disabled:cursor-progress disabled:opacity-75";

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-azul-ti text-white hover:bg-azul-ti-oscuro",
  secondary: "border-marino bg-superficie text-marino hover:bg-tinte",
  danger: "border-transparent bg-error text-white hover:bg-error-oscuro",
  "ghost-danger": "border-error bg-superficie text-error hover:bg-error-fondo",
};

/** Clases de Tailwind de un botón o de un enlace con aspecto de botón. */
export function buttonClass(variant: ButtonVariant, size: "normal" | "compact" = "normal"): string {
  return `${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${size === "compact" ? "px-3.5 py-2" : "px-5 py-2.5"}`;
}

const CONTROL_BASE =
  "w-full rounded-campo border border-borde-campo bg-campo px-3.5 py-2.5 text-noche placeholder:text-secundario disabled:cursor-not-allowed disabled:bg-gris-fondo disabled:text-secundario aria-invalid:border-2 aria-invalid:border-error";

const SURFACE = "rounded-tarjeta border border-borde bg-superficie";
const BADGE_BASE = "inline-flex items-center rounded-full px-3 py-[3px] text-xs font-semibold whitespace-nowrap";

/** Clases de Tailwind que se repiten en varias pantallas. */
export const ClassNames = {
  titleSection: "text-3xl font-bold tracking-tight text-noche max-sm:text-2xl",
  titleCard: "text-base font-semibold text-noche",
  lead: "text-lg text-secundario",
  input: `${CONTROL_BASE} min-h-11`,
  textarea: `${CONTROL_BASE} min-h-27.5 resize-y`,
  checkboxField: "flex min-h-11 items-center gap-3",
  checkbox: "m-0.75 ml-1 size-5.5 accent-azul-ti",
  field: "flex min-w-0 flex-col gap-1.5",
  filterField: "flex min-w-0 flex-[0_1_200px] flex-col gap-1.5",
  fieldLabel: "font-semibold text-noche",
  fieldError: "text-[13px]/[19px] font-medium text-error",
  form: "flex flex-col gap-4",
  formGrid: "grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4",
  formActions: "flex flex-wrap gap-3 pt-2",
  card: `${SURFACE} flex flex-col gap-2 p-6`,
  cardLink: `${SURFACE} flex h-full flex-col gap-2 p-6 transition-[border-color] hover:border-azul`,
  cardIcon: "mb-2 inline-flex size-12 items-center justify-center rounded-boton bg-tinte text-azul",
  emptyState: `${SURFACE} flex flex-col items-center gap-2 px-6 py-10 text-center`,
  tableWrapper: `${SURFACE} overflow-x-auto`,
  table: "w-full border-collapse text-left",
  tableBody: "[&>tr:last-child>*]:border-b-0",
  headCell: "border-b border-borde bg-pagina px-4 py-3.5 text-xs font-semibold whitespace-nowrap text-secundario",
  rowHeader: "border-b border-borde px-4 py-3.5 font-semibold text-noche",
  cell: "border-b border-borde px-4 py-3.5",
  cellMeta: "block text-xs font-normal text-secundario",
  rowActions: "flex flex-wrap gap-2",
  badgeSuccess: `${BADGE_BASE} bg-exito-fondo text-exito`,
  badgeMuted: `${BADGE_BASE} bg-gris-fondo text-gris-texto`,
  badgeWarning: `${BADGE_BASE} bg-alerta-fondo text-alerta`,
  badgeInfo: `${BADGE_BASE} bg-tinte text-azul-ti`,
} as const;
