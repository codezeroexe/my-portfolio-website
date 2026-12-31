import type * as React from "react";
type Div = React.HTMLAttributes<HTMLDivElement>;
type Tone = "accent" | "ink" | "white" | "text";
type Base = { id?: string; className?: string; style?: React.CSSProperties };
type Can = Base & { disabled?: boolean };
/** A choice: a word, or a value with the word shown for it. */
export type Option = string | { value: string; label: string };
export type Link = { label: string; href: string; /** The outline of an icon on a square of 48, shown in the footer. */ icon?: string; /** Its viewBox, if it is another one. */ box?: string };
export type IconName = "Design" | "Web" | "App" | "AI" | "Code" | "Data" | "Mail" | "Chat" | "Time" | "Play" | "Open" | "Search" | "Download" | "Menu" | "Close" | "Add" | "Home" | "File" | "Folder" | "Image" | "Video" | "Calendar" | "Lock" | "Key" | "Shield" | "Bell" | "Eye" | "Account" | "Card" | "Cart" | "Tag" | "Globe" | "Cloud" | "Server" | "Chart" | "Layers" | "Terminal" | "Rocket" | "Phone" | "Pin" | "Settings" | "Edit" | "Copy" | "Link" | "Upload" | "Refresh" | "Check" | "Left" | "Right" | "Up" | "Down" | "Filter" | "Grid" | "Delete" | "Pause" | "Sound" | "Alert" | "Zero";

export interface MarkProps extends React.SVGProps<SVGSVGElement> { /** Width in px, 24 or more. */ size?: number; tone?: Tone; title?: string }
export interface LockupProps extends React.SVGProps<SVGSVGElement> { /** Width in px, 120 or more. */ size?: number; tone?: Tone; title?: string }
export interface IconProps extends React.SVGProps<SVGSVGElement> { name: IconName; size?: number; /** Needed when the icon stands alone. */ title?: string }
export interface RippleProps extends Div { tone?: "paper" | "ink" | "red" | "blue" | "quiet"; zoom?: number; /** Centre of the crop, in logo units. */ x?: number; y?: number; moving?: boolean; /** Lines per second. */ speed?: number }
export interface FrostProps extends Div { mix?: "light" | "dark" | "red" | "blue"; moving?: boolean }

export interface ButtonProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> { disabled?: boolean; /** The word, if it is not given as text inside. */ label?: string; children?: string; tone?: "black" | "red" | "blue"; /** The main action on a view: carries the logo. */ accent?: boolean; href?: string; type?: "button" | "submit" | "reset"; /** Gets plain clicks on a link, for your router. */ onNavigate?: (href: string) => void }
export interface HoldButtonProps extends Can { label?: string; children?: string; tone?: "black" | "red" | "blue"; /** Lines run past the edges into particles. */ spread?: boolean; /** The word shown afterwards. */ done?: string; onHold?: () => void }
export interface TipButtonProps extends Can { label: string; tip: string; onClick?: () => void }

export interface SwitchProps extends Can { label: string; checked?: boolean; defaultChecked?: boolean; /** Adds a value to the form around it. */ name?: string; onChange?: (on: boolean) => void }
export interface CheckProps extends SwitchProps { shape?: "tick" | "cross" | "square" | "diamond" | "logo" }
interface Several extends Base { label: string; options: Option[]; value?: string[]; defaultValue?: string[]; name?: string; onChange?: (values: string[]) => void }
interface OneOf extends Base { label: string; options: Option[]; value?: string; defaultValue?: string; name?: string; onChange?: (value: string) => void }
export interface CheckListProps extends Several { /** The word on the box that takes them all. */ all?: string }
export interface CheckBarProps extends Several {}
export interface TagPickerProps extends Several {}
export interface ChoiceBarProps extends OneOf {}
export interface RadioProps extends OneOf { look?: "list" | "ripple" | "letters" }
export interface MenuProps extends OneOf, Can { placeholder?: string }

export interface FieldProps extends Can { label: string; value?: string; defaultValue?: string; type?: string; /** Lines: makes it a long field. */ rows?: number; hint?: string; error?: string; placeholder?: string; /** Answers with an empty text, or with what is wrong. */ validate?: (value: string) => string; required?: boolean; autoComplete?: string; name?: string; onChange?: (value: string) => void }
export interface FileUploadProps extends Base { label?: string; accept?: string; multiple?: boolean; /** 0 to 100. Without it the drawing runs by itself. */ progress?: number; name?: string; onFiles?: (files: File[]) => void }
export interface DatePickerProps extends Base { label: string; /** YYYY-MM-DD */ value?: string; defaultValue?: string; /** First year, 2000 by default. */ from?: number; /** Last year, 2099 by default. */ to?: number; name?: string; onChange?: (value: string) => void }

export interface FaderProps extends Can { label: string; value?: number; defaultValue?: number; min?: number; max?: number; step?: number; unit?: string; name?: string; onChange?: (value: number) => void }
export interface DialProps extends FaderProps {}
export interface FaderSetProps extends Base { label: string; items: string[]; /** 0 to 100 each. */ value?: number[]; defaultValue?: number[]; onChange?: (values: number[]) => void }

export interface MessageProps extends Base { open: boolean; title: string; text?: string; /** How long it stays. 0 keeps it. */ seconds?: number; /** Pins it to the corner of the screen. */ corner?: boolean; onClose?: () => void }
export interface DialogProps extends Base { open: boolean; title: string; text?: string; /** The word on the red button. */ action: string; cancel?: string; done?: string; /** false makes the action a normal click. */ hold?: boolean; onAction?: () => void; onClose?: () => void }
export interface LoaderProps extends Base { look?: "curve" | "ripple" | "focus"; /** In px, for the curve. */ size?: number; label?: string }
export interface ProgressProps extends Base { look?: "window" | "gauge" | "lines"; value: number; label: string }
export interface StatusProps extends Can { /** 0 waiting, 1 in progress, 2 done. */ value?: 0 | 1 | 2; defaultValue?: 0 | 1 | 2; names?: [string, string, string]; label?: string; name?: string; onChange?: (value: number) => void }
export interface TagsProps extends Base { label?: string; options: Option[]; onRemove?: (value: string) => void }

export interface SiteNavProps extends Base { name?: string; home?: string; /** Up to four. */ links: Link[]; /** Address of the open page. */ current?: string; label?: string; onNavigate?: (href: string) => void }
export interface SiteFooterProps extends Base { name?: string; line?: string; groups?: Link[][]; label?: string; onNavigate?: (href: string) => void }
export interface CardProps extends Base { title: string; text?: string; href?: string; look?: "quiet" | "logo" | "focus"; /** The other colouring of the same look. */ second?: boolean; onNavigate?: (href: string) => void }
export interface AccordionProps extends Base { items: { title: string; text: string }[]; /** Open at the start, counted from 0. */ open?: number[] }
export interface StepsProps extends Base { items: string[]; /** Counted from 0. */ value?: number; defaultValue?: number; look?: "bar" | "logo"; buttons?: boolean; label?: string; onChange?: (step: number) => void }
export interface PagesProps extends Base { total: number; /** Counted from 1. */ value?: number; defaultValue?: number; label?: string; onChange?: (page: number) => void }
export interface TableProps extends Base { label: string; columns: string[]; rows: string[][]; /** The chosen row, counted from 0. */ value?: number; defaultValue?: number; /** CSS grid columns, such as "2fr 1fr 1fr". */ widths?: string; onChange?: (row: number) => void }

export declare function Mark(props: MarkProps): React.JSX.Element;
export declare function Lockup(props: LockupProps): React.JSX.Element;
export declare function Icon(props: IconProps): React.JSX.Element;
export declare function Frost(props: FrostProps): React.JSX.Element;
export declare function Button(props: ButtonProps): React.JSX.Element;
export declare function HoldButton(props: HoldButtonProps): React.JSX.Element;
export declare function Switch(props: SwitchProps): React.JSX.Element;
export declare function Check(props: CheckProps): React.JSX.Element;
export declare function CheckList(props: CheckListProps): React.JSX.Element;
export declare function CheckBar(props: CheckBarProps): React.JSX.Element;
export declare function TagPicker(props: TagPickerProps): React.JSX.Element;
export declare function ChoiceBar(props: ChoiceBarProps): React.JSX.Element;
export declare function Radio(props: RadioProps): React.JSX.Element;
export declare function Menu(props: MenuProps): React.JSX.Element;
export declare function Field(props: FieldProps): React.JSX.Element;
export declare function FileUpload(props: FileUploadProps): React.JSX.Element;
export declare function DatePicker(props: DatePickerProps): React.JSX.Element;
export declare function Fader(props: FaderProps): React.JSX.Element;
export declare function FaderSet(props: FaderSetProps): React.JSX.Element;
export declare function Dial(props: DialProps): React.JSX.Element;
export declare function Message(props: MessageProps): React.JSX.Element;
export declare function Dialog(props: DialogProps): React.JSX.Element;
export declare function Loader(props: LoaderProps): React.JSX.Element;
export declare function Progress(props: ProgressProps): React.JSX.Element;
export declare function Status(props: StatusProps): React.JSX.Element;
export declare function Tags(props: TagsProps): React.JSX.Element;
export declare function TipButton(props: TipButtonProps): React.JSX.Element;
export declare function SiteNav(props: SiteNavProps): React.JSX.Element;
export declare function Steps(props: StepsProps): React.JSX.Element;
export declare function Pages(props: PagesProps): React.JSX.Element;
export declare function Accordion(props: AccordionProps): React.JSX.Element;
export declare function Table(props: TableProps): React.JSX.Element;
export declare function Card(props: CardProps): React.JSX.Element;
export declare function SiteFooter(props: SiteFooterProps): React.JSX.Element;
export declare function Ripple(props: RippleProps): React.JSX.Element;
export declare const iconNames: IconName[];
/** Without React: puts a part into an element. */
export declare function mount(host: Element, name: string, options?: Record<string, unknown>): { element: HTMLElement; set(value: unknown): void; stop(): void };
