import type { IconType } from 'react-icons';
import type { ReactNode } from 'react';
import type { SchedulingState } from"../app/features/simulationforms/schedulingSlicer"
export type FunctionProp = {
  func: () => void;
};

export interface IFormInputs{
label: string;
type: string;
id: string;
name:string;
}
export interface ISidebarItem {
  label: string;
  href?: string;
  downIcon?: ReactNode;
  upicon?: ReactNode;
  children?: ISidebarItem[];
  icon?: ReactNode;
}
export interface ISidebarSection {
  heading: string;
  items: ISidebarItem[];
}
export interface ISocial {
  id: number;
  icon: IconType;
  url: string;
}
export interface INavbarItems{
   href: string;
    item: string;
    id: number;
}
export interface IFeatures {
   title: string;
    details: string;
    id: number;
}
export interface IInputs{
  label: string;
    type: string;
    id: string;
    name: string;
    placeHolder: string;
    className ?: string;
}
export interface IRevenueCard {
   icon:ReactNode;
   title:string;
   value:string;

}
export interface INewSimulationNav{
  item:string;
  href : string;
}
export interface IMatric{
  name:string;
  value:number;
}
export interface IFormCard{
  icon:ReactNode;
  title:string;
  subtitle:string;
  backgroundcolor:"bg-bg-card"|"bg-surface"|"bg-card"|"bg-text-secondary"|"";
}
export type ModalType =
  | "department"
  | "tone"
  | "audience"
  | "language";

export interface Employee {
   id:number,
    name: string,
    department: string,
    behaviorPattern: string,
    lastSimulationResult: string,
    riskLevel:string,
    trainingStatus:string,
}
export interface ISchedulingField {
  label: string;
  name: keyof SchedulingState;
  type: "select" | "datetime-local";
  placeholder?: string;
  width: string;
  options?: string[];
}

