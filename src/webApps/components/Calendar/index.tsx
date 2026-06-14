import React from "react";
import { Calendar as HeroCalendar, CalendarProps as HeroCalendarProps } from "@heroui/react";

export interface CalendarProps extends HeroCalendarProps {}

export function Calendar(props: CalendarProps) {
  return (
    <HeroCalendar.Root {...props}>
      <HeroCalendar.Header>
        <HeroCalendar.NavButton slot="previous" />
        <HeroCalendar.Heading />
        <HeroCalendar.NavButton slot="next" />
      </HeroCalendar.Header>
      <HeroCalendar.Grid>
        <HeroCalendar.GridHeader>
          {(day: any) => <HeroCalendar.HeaderCell>{day}</HeroCalendar.HeaderCell>}
        </HeroCalendar.GridHeader>
        <HeroCalendar.GridBody>
          {(date: any) => <HeroCalendar.Cell date={date} />}
        </HeroCalendar.GridBody>
      </HeroCalendar.Grid>
    </HeroCalendar.Root>
  );
}
