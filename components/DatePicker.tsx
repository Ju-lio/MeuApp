"use client";

import { useState } from "react";
import { Button, Box, Text } from "@primer/react";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@primer/octicons-react";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import styled from "styled-components";
import { formatDateDisplay } from "@/lib/date";

const DatePickerContainer = styled.div`
  position: relative;
`;

const DateButton = styled(Button)`
  display: flex;
  align-items: center;
  gap: var(--space-2);

  svg {
    margin-right: 4px;
  }
`;

const Popover = styled(Box)<{ $isOpen: boolean }>`
  display: ${(props) => (props.$isOpen ? "block" : "none")};
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  background: var(--color-canvas-default);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-2);
  box-shadow: var(--shadow-lg);
  padding: var(--space-3);
  z-index: 1000;
  min-width: 280px;
`;

const CalendarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-3);
`;

const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
`;

const DayHeader = styled.div`
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  color: var(--color-fg-muted);
  padding: 4px;
`;

const DayButton = styled(Button)<{
  $isSelected: boolean;
  $isCurrentMonth: boolean;
}>`
  width: 100%;
  height: 36px;
  padding: 0;
  font-size: 13px;
  border-radius: var(--radius-1);
  background: ${(props) =>
    props.$isSelected ? "var(--color-accent-emphasis)" : "transparent"};
  color: ${(props) =>
    props.$isSelected
      ? "#ffffff"
      : props.$isCurrentMonth
      ? "var(--color-fg-default)"
      : "var(--color-fg-muted)"};

  &:hover {
    background: ${(props) =>
      props.$isSelected
        ? "var(--color-accent-emphasis)"
        : "var(--color-canvas-subtle)"};
  }
`;

interface DatePickerProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

export function DatePicker({ selectedDate, onDateChange }: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(selectedDate);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Pad start of month to start on Sunday
  const firstDayOfWeek = monthStart.getDay();
  const previousMonthEnd = endOfMonth(subMonths(currentMonth, 1));
  const paddingDays = Array.from({ length: firstDayOfWeek }, (_, i) => {
    const day = new Date(previousMonthEnd);
    day.setDate(previousMonthEnd.getDate() - (firstDayOfWeek - i - 1));
    return day;
  });

  const allDays = [...paddingDays, ...daysInMonth];

  const handleDateSelect = (date: Date) => {
    onDateChange(date);
    setIsOpen(false);
  };

  const handlePrevMonth = () => {
    setCurrentMonth((prev) => subMonths(prev, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth((prev) => addMonths(prev, 1));
  };

  return (
    <DatePickerContainer>
      <DateButton onClick={() => setIsOpen(!isOpen)} aria-label="Select date">
        <CalendarIcon />
        <Text>{formatDateDisplay(selectedDate)}</Text>
      </DateButton>

      <Popover $isOpen={isOpen}>
        <CalendarHeader>
          <Button size="small" variant="invisible" onClick={handlePrevMonth}>
            <ChevronLeftIcon />
          </Button>
          <Text fontWeight="semibold">
            {format(currentMonth, "MMMM yyyy", { locale: ptBR })}
          </Text>
          <Button size="small" variant="invisible" onClick={handleNextMonth}>
            <ChevronRightIcon />
          </Button>
        </CalendarHeader>

        <CalendarGrid>
          {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
            <DayHeader key={day}>{day}</DayHeader>
          ))}

          {allDays.map((day, index) => (
            <DayButton
              key={index}
              size="small"
              variant="invisible"
              $isSelected={isSameDay(day, selectedDate)}
              $isCurrentMonth={isSameMonth(day, currentMonth)}
              onClick={() => handleDateSelect(day)}
            >
              {format(day, "d")}
            </DayButton>
          ))}
        </CalendarGrid>
      </Popover>
    </DatePickerContainer>
  );
}
