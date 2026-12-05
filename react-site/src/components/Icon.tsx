import { House, LayoutDashboard, BookOpen, Database, Terminal, ChartNoAxesCombined, LibraryBig, Circle, Clock, CircleCheck, Menu, X, Github, FileText, ArrowRight } from 'lucide-react';
const icons={home:House,dashboard:LayoutDashboard,book:BookOpen,database:Database,terminal:Terminal,progress:ChartNoAxesCombined,library:LibraryBig,circle:Circle,clock:Clock,check:CircleCheck,menu:Menu,close:X,github:Github,file:FileText,arrow:ArrowRight};
export type IconName=keyof typeof icons;
export function Icon({name,size=18}:{name:IconName;size?:number}){const Glyph=icons[name];return <Glyph className="lab-icon" size={size} strokeWidth={1.75} aria-hidden="true" focusable="false"/>}
