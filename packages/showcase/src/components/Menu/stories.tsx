import React, { useState } from 'react';
import { Menu, MenuItem, Sidebar } from '@prismal/react';
import type { MenuItemData } from "@prismal/react";
import type { Meta, StoryObj } from "@storybook/react";

const meta = {
    title: 'Commons/Menu',
    component: Menu,
    argTypes: {
        spacing: {
            control: 'select',
            options: ['xs', 'sm', 'md', 'lg', 'xl']
        },
        mode: {
            control: 'select',
            options: ['horizontal', 'vertical']
        }
    }
} satisfies Meta<typeof Menu>;

export default meta;

type Story = StoryObj<typeof meta>;

const menuData: MenuItemData[] = [
    { label: "Dashboard", iconName: "home", onClick: () => console.log("Dashboard") },
    { 
        label: "Settings", 
        iconName: "cog",
        defaultOpen: true,
        items: [
            { label: "Profile", iconName: "user" },
            { label: "Security", iconName: "lock" },
            { 
                label: "Theme",
                iconName: "paint-brush",
                items: [
                    { label: "Light", iconName: "sun-o" },
                    { label: "Dark", iconName: "moon-o" }
                ]
            }
        ]
    },
    { 
        label: "Analytics", 
        iconName: "bar-chart",
        items: [
            { label: "Realtime" },
            { label: "Reports" }
        ]
    },
    { label: "Logout", iconName: "sign-out" }
];

export const Default: Story = {
    args: {
        data: menuData,
        style: { width: '100%', border: '1px solid #e5e7eb' }
    }
};

export const SpacingLarge: Story = {
    args: {
        ...Default.args,
        spacing: 'xl'
    }
};

export const Composed: Story = {
    render: (args) => (
        <Menu {...args} style={{ width: '100%', border: '1px solid #e5e7eb' }}>
            <MenuItem label="Home" iconName="home" />
            <MenuItem label="Library" iconName="book">
                <Menu spacing={args.spacing}>
                    <MenuItem label="Recent" />
                    <MenuItem label="Favorites" />
                </Menu>
            </MenuItem>
            <MenuItem label="Community" iconName="users" />
        </Menu>
    )
};

export const InSidebar: Story = {
    render: () => {
        const [collapsed, setCollapsed] = useState(false);
        return (
            <div style={{ height: '500px', display: 'flex', border: '1px solid #e5e7eb' }}>
                <Sidebar
                    mode="static"
                    collapsible
                    collapsed={collapsed}
                    toggleCollapsed={() => setCollapsed(!collapsed)}
                    width="260px"
                    collapsedWidth="4rem"
                >
                    <Menu data={menuData} spacing="xs" />
                </Sidebar>
                <div style={{ padding: '2rem', flex: 1, background: '#fafafa' }}>
                    <h3>Main Page Content</h3>
                    <p>Toggle the sidebar using the collapse handle or resize. In expanded mode, submenus expand inline as an accordion. In collapsed rail mode, submenus switch to floating dropdowns.</p>
                </div>
            </div>
        );
    }
};

export const VerticalInline: Story = {
    render: () => (
        <div style={{ width: '280px', padding: '1rem', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
            <Menu mode="vertical" data={menuData} spacing="xs" />
        </div>
    )
};
