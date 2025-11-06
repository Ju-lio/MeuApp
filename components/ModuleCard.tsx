"use client";

import { Box, Heading, Button, Text, Checkbox, Label } from "@primer/react";
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  CheckIcon,
} from "@primer/octicons-react";
import styled from "styled-components";
import type { Item, ModuleDefinition } from "@/types";

const Card = styled(Box)`
  background: var(--color-canvas-default);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-2);
  padding: var(--space-3);
  margin-bottom: var(--space-3);
  box-shadow: var(--shadow-sm);
  max-width: 100%;
  overflow: hidden;
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-3);
  padding-bottom: var(--space-2);
  border-bottom: 1px solid var(--color-border-muted);
`;

const CardTitle = styled(Heading)`
  font-size: 16px;
  font-weight: 600;
  margin: 0;
`;

const ItemsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  max-width: 100%;
  overflow: hidden;
`;

const ItemRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  padding: var(--space-2);
  border-radius: var(--radius-1);
  transition: background 0.15s ease;
  max-width: 100%;
  overflow: hidden;

  &:hover {
    background: var(--color-canvas-subtle);
  }
`;

const ItemContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const ItemTitle = styled(Text)<{ $completed: boolean }>`
  font-weight: 500;
  text-decoration: ${(props) => (props.$completed ? "line-through" : "none")};
  color: ${(props) =>
    props.$completed ? "var(--color-fg-muted)" : "var(--color-fg-default)"};
  word-break: break-word;
`;

const ItemDescription = styled(Text)`
  font-size: 12px;
  color: var(--color-fg-muted);
  margin-top: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

const ItemActions = styled.div`
  display: flex;
  gap: var(--space-1);
  opacity: 0;
  transition: opacity 0.15s ease;

  ${ItemRow}:hover & {
    opacity: 1;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: var(--space-4);
  color: var(--color-fg-muted);
`;

const PublicBadge = styled(Label)`
  font-size: 11px;
  margin-left: var(--space-2);
`;

interface ModuleCardProps {
  module: ModuleDefinition;
  items: Item[];
  onAddClick: () => void;
  onEditClick: (item: Item) => void;
  onDeleteClick: (item: Item) => void;
  onToggleComplete?: (item: Item) => void;
}

export function ModuleCard({
  module,
  items,
  onAddClick,
  onEditClick,
  onDeleteClick,
  onToggleComplete,
}: ModuleCardProps) {
  const showCompleteToggle = module.key === "tasks";

  return (
    <Card>
      <CardHeader>
        <div style={{ display: "flex", alignItems: "center" }}>
          <CardTitle>{module.title}</CardTitle>
        </div>
        <Button
          size="small"
          onClick={onAddClick}
          aria-label={`Add ${module.title}`}
        >
          <PlusIcon />
        </Button>
      </CardHeader>

      {items.length === 0 ? (
        <EmptyState>
          <Text>Nenhum item para hoje</Text>
        </EmptyState>
      ) : (
        <ItemsList>
          {items.map((item) => (
            <ItemRow key={item.id}>
              {showCompleteToggle && onToggleComplete && (
                <Checkbox
                  checked={item.completed}
                  onChange={() => onToggleComplete(item)}
                  aria-label={`Mark ${item.title} as complete`}
                />
              )}
              <ItemContent>
                <div>
                  <ItemTitle $completed={item.completed}>
                    {item.title}
                  </ItemTitle>
                  {item.is_public && (
                    <PublicBadge variant="accent">Público</PublicBadge>
                  )}
                </div>
                {item.content && (
                  <ItemDescription>{item.content}</ItemDescription>
                )}
              </ItemContent>
              <ItemActions>
                <Button
                  size="small"
                  variant="invisible"
                  onClick={() => onEditClick(item)}
                  aria-label={`Edit ${item.title}`}
                >
                  <PencilIcon size={14} />
                </Button>
                <Button
                  size="small"
                  variant="invisible"
                  onClick={() => onDeleteClick(item)}
                  aria-label={`Delete ${item.title}`}
                >
                  <TrashIcon size={14} />
                </Button>
              </ItemActions>
            </ItemRow>
          ))}
        </ItemsList>
      )}
    </Card>
  );
}
