import { render, cleanup, fireEvent } from '@testing-library/react';
import { afterEach, describe, it, expect, jest } from '@jest/globals';
import React from 'react';
import Menu, { MenuItem, MenuItemData } from '../';
import { SheetContext } from '../../Sheet/context';

afterEach(() => cleanup());

describe('Menu component', () => {
    it('renders horizontal items by default', () => {
        const data: MenuItemData[] = [
            { label: 'Item 1' },
            { label: 'Item 2' }
        ];

        const { container } = render(<Menu data={data} />);
        const menuEl = container.querySelector('.prismal-menu');
        expect(menuEl).not.toBeNull();
        expect(menuEl?.classList.contains('is-vertical')).toBe(false);
        expect(menuEl?.classList.contains('is-in-sidebar')).toBe(false);

        const items = container.querySelectorAll('.prismal-menu-items > .prismal-menu-item');
        expect(items.length).toBe(2);
        expect(items[0].textContent).toContain('Item 1');
        expect(items[1].textContent).toContain('Item 2');
    });

    it('renders dropdown for submenus in horizontal mode', () => {
        const data: MenuItemData[] = [
            {
                label: 'Parent',
                items: [
                    { label: 'Subitem 1' },
                    { label: 'Subitem 2' }
                ]
            }
        ];

        const { container } = render(<Menu data={data} />);
        // Horizontal submenu uses Dropdown
        const dropdownEl = container.querySelector('.prismal-dropdown');
        expect(dropdownEl).not.toBeNull();
        expect(container.querySelector('.prismal-menu-group')).toBeNull();
    });

    it('renders inline collapsible accordion in vertical mode', () => {
        const onToggle = jest.fn();
        const data: MenuItemData[] = [
            {
                label: 'Parent',
                onToggle,
                items: [
                    { label: 'Child 1' },
                    { label: 'Child 2' }
                ]
            }
        ];

        const { container } = render(<Menu mode="vertical" data={data} />);
        const menuEl = container.querySelector('.prismal-menu');
        expect(menuEl?.classList.contains('is-vertical')).toBe(true);

        // Uses inline group instead of Dropdown
        const groupEl = container.querySelector('.prismal-menu-group');
        expect(groupEl).not.toBeNull();
        expect(container.querySelector('.prismal-dropdown')).toBeNull();

        // Has chevron indicator
        const chevron = container.querySelector('.prismal-menu-item-chevron');
        expect(chevron).not.toBeNull();
        expect(chevron?.classList.contains('is-open')).toBe(false);

        // Submenu starts closed
        const submenu = container.querySelector('.prismal-menu-submenu');
        expect(submenu?.classList.contains('is-open')).toBe(false);

        // Click parent item to toggle open
        const parentTrigger = container.querySelector('.prismal-menu-item.has-submenu');
        expect(parentTrigger).not.toBeNull();
        if (parentTrigger) {
            fireEvent.click(parentTrigger);
        }

        expect(submenu?.classList.contains('is-open')).toBe(true);
        expect(chevron?.classList.contains('is-open')).toBe(true);
        expect(onToggle).toHaveBeenCalledWith(true);

        // Click again to close
        if (parentTrigger) {
            fireEvent.click(parentTrigger);
        }
        expect(submenu?.classList.contains('is-open')).toBe(false);
        expect(chevron?.classList.contains('is-open')).toBe(false);
        expect(onToggle).toHaveBeenCalledWith(false);
    });

    it('automatically uses vertical mode and inline submenus when inside a Sheet sidebar', () => {
        const data: MenuItemData[] = [
            {
                label: 'Projects',
                items: [
                    { label: 'Active' },
                    { label: 'Archived' }
                ]
            }
        ];

        const { container } = render(
            <SheetContext.Provider value={{ inSheet: true, collapsed: false, side: 'left' }}>
                <Menu data={data} />
            </SheetContext.Provider>
        );

        const menuEl = container.querySelector('.prismal-menu');
        expect(menuEl?.classList.contains('is-in-sidebar')).toBe(true);
        expect(menuEl?.classList.contains('is-vertical')).toBe(true);

        const groupEl = container.querySelector('.prismal-menu-group');
        expect(groupEl).not.toBeNull();
    });

    it('respects defaultOpen in vertical mode', () => {
        const data: MenuItemData[] = [
            {
                label: 'Docs',
                defaultOpen: true,
                items: [
                    { label: 'Getting Started' }
                ]
            }
        ];

        const { container } = render(<Menu mode="vertical" data={data} />);
        const submenu = container.querySelector('.prismal-menu-submenu');
        expect(submenu?.classList.contains('is-open')).toBe(true);
        const chevron = container.querySelector('.prismal-menu-item-chevron');
        expect(chevron?.classList.contains('is-open')).toBe(true);
    });

    it('falls back to dropdown in collapsed sidebar rail', () => {
        const data: MenuItemData[] = [
            {
                label: 'Settings',
                iconName: 'cog',
                items: [
                    { label: 'Profile' }
                ]
            }
        ];

        const { container } = render(
            <SheetContext.Provider value={{ inSheet: true, collapsed: true, side: 'left' }}>
                <Menu data={data} />
            </SheetContext.Provider>
        );

        // Collapsed rail renders icon-only and uses Dropdown for flyout
        expect(container.querySelector('.prismal-dropdown')).not.toBeNull();
        expect(container.querySelector('.prismal-menu-group')).toBeNull();
    });
});
