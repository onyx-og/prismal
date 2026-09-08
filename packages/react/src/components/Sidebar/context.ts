// Compatibility shim. The sidebar's layout context is now the Sheet context,
// which carries the same collapsed state plus the side the panel is attached
// to. Re-exported here so existing imports keep working.
export {
    SheetContext as SidebarContext,
    useSheetContext as useSidebarContext,
    isVerticalSide
} from 'components/Sheet/context';
export type {
    SheetContextValue as SidebarContextValue,
    SheetSide
} from 'components/Sheet/context';
