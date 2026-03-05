"use client";

import { useEffect, useRef } from "react";
import {
  type ColumnDefinition,
  type Options,
  TabulatorFull as Tabulator,
} from "tabulator-tables";

interface TabulatorTableProps {
  columns?: ColumnDefinition[];
  data?: Record<string, unknown>[];
  options?: Omit<Options, "data" | "columns">;
  onTableBuilt?: (table: Tabulator) => void;
}

export const TabulatorTable = ({
  columns = [],
  data = [],
  options = {},
  onTableBuilt,
}: TabulatorTableProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<Tabulator | null>(null);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const handleTableBuilt = () => {
      tableRef.current = tabulatorInstance;
      onTableBuilt?.(tabulatorInstance);
    };
    const tabulatorInstance = new Tabulator(containerRef.current, {
      data,
      columns,
      layout: "fitColumns",
      ...options,
    });

    tabulatorInstance.on("tableBuilt", handleTableBuilt);

    return () => {
      tabulatorInstance.off("tableBuilt", handleTableBuilt);
    };
  }, [columns, data, options, onTableBuilt]);

  useEffect(() => {
    if (tableRef.current && data) {
      tableRef.current.setData(data).catch((err: unknown) => {
        console.error(
          "[TabulatorTable] setData failed (table destroyed?):",
          err,
        );
      });
    }
  }, [data]);

  return <div ref={containerRef} style={{ width: "100%", minHeight: 200 }} />;
};
