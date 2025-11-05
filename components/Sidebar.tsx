'use client';

import { NavList } from '@primer/react';
import {
  HomeIcon,
  ChecklistIcon,
  LightBulbIcon,
  CommentIcon,
  GraphIcon,
  TagIcon,
  GearIcon,
} from '@primer/octicons-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import styled from 'styled-components';

const SidebarContainer = styled.aside<{ $isOpen: boolean }>`
  position: fixed;
  top: 60px;
  left: 0;
  bottom: 0;
  width: 260px;
  background: var(--color-canvas-subtle);
  border-right: 1px solid var(--color-border-default);
  padding: var(--space-3);
  overflow-y: auto;
  z-index: 90;
  transition: transform 0.2s ease-in-out;

  @media (max-width: 768px) {
    transform: ${(props) =>
      props.$isOpen ? 'translateX(0)' : 'translateX(-100%)'};
  }

  @media (min-width: 769px) {
    transform: translateX(0);
  }
`;

const Overlay = styled.div<{ $isOpen: boolean }>`
  display: none;

  @media (max-width: 768px) {
    display: ${(props) => (props.$isOpen ? 'block' : 'none')};
    position: fixed;
    top: 60px;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 89;
  }
`;

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { href: '/', label: 'Dashboard', icon: HomeIcon },
  { href: '/tasks', label: 'Tarefas', icon: ChecklistIcon },
  { href: '/inspirations', label: 'Inspirações', icon: LightBulbIcon },
  { href: '/thoughts', label: 'Pensamentos', icon: CommentIcon },
  { href: '/finance', label: 'Financeiro', icon: GraphIcon },
  { href: '/categories', label: 'Categorias', icon: TagIcon },
  { href: '/settings', label: 'Configurações', icon: GearIcon },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <Overlay $isOpen={isOpen} onClick={onClose} />
      <SidebarContainer $isOpen={isOpen}>
        <NavList>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <NavList.Item
                key={item.href}
                as={Link}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={onClose}
              >
                <NavList.LeadingVisual>
                  <Icon />
                </NavList.LeadingVisual>
                {item.label}
              </NavList.Item>
            );
          })}
        </NavList>
      </SidebarContainer>
    </>
  );
}
