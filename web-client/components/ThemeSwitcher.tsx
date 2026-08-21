"use client";
import {useTheme} from "next-themes";
import {useEffect, useState} from "react";
import {Dropdown, DropdownItem, DropdownMenu, DropdownPopover, DropdownTrigger,} from "@heroui/react";

import {Monitor, Moon, Sun} from "lucide-react";

export function ThemeSwitcher() {
    const [mounted, setMounted] = useState(false);
    const {theme, setTheme} = useTheme();

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const Icon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor;

    return (
        <Dropdown>
            <DropdownTrigger
                className="w-full h-full flex items-center justify-start gap-2"
                aria-label="Toggle Theme"
            >
                <Icon size={16}/>
                {theme && (theme.charAt(0).toUpperCase() + theme.slice(1))}
            </DropdownTrigger>
            <DropdownPopover>
                <DropdownMenu
                    aria-label="Theme Switcher"
                    onAction={(key) => setTheme(key as string)}
                >
                    <DropdownItem id="light" textValue="Light">Light</DropdownItem>
                    <DropdownItem id="dark" textValue="Dark">Dark</DropdownItem>
                    <DropdownItem id="system" textValue="System">System</DropdownItem>
                </DropdownMenu>
            </DropdownPopover>
        </Dropdown>
    );
}
