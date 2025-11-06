"use client";

import { useState } from "react";
import {
  Header as PrimerHeader,
  Avatar,
  Button,
  ActionMenu,
  ActionList,
} from "@primer/react";
import { ThreeBarsIcon, SignOutIcon, PersonIcon } from "@primer/octicons-react";
import { useAuth } from "@/lib/auth-context";
import styled from "styled-components";

const StyledHeader = styled(PrimerHeader)`
  background: var(--color-canvas-default);
  border-bottom: 1px solid var(--color-border-default);
  padding: var(--space-3);
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: var(--shadow-sm);
`;

const HeaderContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1280px;
  margin: 0 auto;
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-3);
`;

const Logo = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: var(--color-fg-default);
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-2);

  /* Force ActionMenu overlay to appear on top */
  [data-overlay-container] {
    z-index: 1001 !important;
  }
`;

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { profile, signOut } = useAuth();

  return (
    <StyledHeader>
      <HeaderContent>
        <LeftSection>
          <Button
            variant="invisible"
            onClick={onMenuClick}
            aria-label="Toggle menu"
            className="hide-desktop"
          >
            <ThreeBarsIcon />
          </Button>
          <Logo>MeuApp</Logo>
        </LeftSection>

        <RightSection>
          <ActionMenu>
            <ActionMenu.Anchor>
              <Button variant="invisible" aria-label="User menu">
                <Avatar
                  src={(profile?.avatar_url || "") as string}
                  size={32}
                  alt={profile?.display_name ?? "User"}
                />
              </Button>
            </ActionMenu.Anchor>

            <ActionMenu.Overlay>
              <ActionList>
                <ActionList.Item>
                  <ActionList.LeadingVisual>
                    <PersonIcon />
                  </ActionList.LeadingVisual>
                  {profile?.display_name || profile?.email}
                </ActionList.Item>
                <ActionList.Divider />
                <ActionList.Item variant="danger" onSelect={signOut}>
                  <ActionList.LeadingVisual>
                    <SignOutIcon />
                  </ActionList.LeadingVisual>
                  Sair
                </ActionList.Item>
              </ActionList>
            </ActionMenu.Overlay>
          </ActionMenu>
        </RightSection>
      </HeaderContent>
    </StyledHeader>
  );
}
