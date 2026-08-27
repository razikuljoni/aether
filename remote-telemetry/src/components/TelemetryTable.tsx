import React, { useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';
import { motion } from 'framer-motion';

interface ModuleSystemRow {
  id: string;
  subsystem: string;
  status: 'NOMINAL' | 'DEGRADED' | 'STANDBY';
  load: string;
  temp: string;
  voltage: string;
}

const mockSubsystems: ModuleSystemRow[] = [
  { id: 'SYS-01', subsystem: 'PRIMARY ION DRIVE', status: 'NOMINAL', load: '78%', temp: '412 K', voltage: '850 V' },
  { id: 'SYS-02', subsystem: 'DEFLECTOR SHIELD MATRIX', status: 'NOMINAL', load: '94%', temp: '380 K', voltage: '1200 V' },
  { id: 'SYS-03', subsystem: 'DARK MATTER CONDENSER', status: 'DEGRADED', load: '45%', temp: '520 K', voltage: '640 V' },
  { id: 'SYS-04', subsystem: 'LIFE SUPPORT O2 RECYCLER', status: 'NOMINAL', load: '98%', temp: '298 K', voltage: '240 V' },
  { id: 'SYS-05', subsystem: 'LONG-RANGE QUANTUM COMM', status: 'STANDBY', load: '12%', temp: '310 K', voltage: '480 V' },
  { id: 'SYS-06', subsystem: 'ORBITAL LIDAR ARRAY', status: 'NOMINAL', load: '62%', temp: '340 K', voltage: '510 V' },
];

const columnHelper = createColumnHelper<ModuleSystemRow>();

const columns = [
  columnHelper.accessor('id', {
    header: 'ID',
    cell: (info) => <span className="font-mono text-[#00F0FF]">{info.getValue()}</span>,
  }),
  columnHelper.accessor('subsystem', {
    header: 'SUBSYSTEM',
    cell: (info) => <span className="font-semibold text-[#E6EDF3]">{info.getValue()}</span>,
  }),
  columnHelper.accessor('status', {
    header: 'STATUS',
    cell: (info) => {
      const status = info.getValue();
      const color =
        status === 'NOMINAL'
          ? 'text-[#00F0FF] bg-[#00F0FF]/10 border-[#00F0FF]/30'
          : status === 'DEGRADED'
          ? 'text-[#FFB800] bg-[#FFB800]/10 border-[#FFB800]/30'
          : 'text-[#8B949E] bg-[#8B949E]/10 border-[#8B949E]/30';
      return (
        <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${color}`}>
          {status}
        </span>
      );
    },
  }),
  columnHelper.accessor('load', {
    header: 'LOAD',
    cell: (info) => <span className="font-mono text-[#8B949E]">{info.getValue()}</span>,
  }),
  columnHelper.accessor('temp', {
    header: 'TEMP',
    cell: (info) => <span className="font-mono text-[#8B949E]">{info.getValue()}</span>,
  }),
  columnHelper.accessor('voltage', {
    header: 'VOLTAGE',
    cell: (info) => <span className="font-mono text-[#8B949E]">{info.getValue()}</span>,
  }),
];

export function TelemetryTable() {
  const [data] = useState(() => [...mockSubsystems]);
  const [mousePos, setMousePos] = useState({ y: 0, show: false });

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ y: e.clientY - rect.top, show: true });
  };

  return (
    <div className="w-full bg-[#0D1117]/70 backdrop-blur-md border border-[rgba(0,240,255,0.25)] rounded-lg p-6 flex flex-col justify-between shadow-[0_0_25px_rgba(0,240,255,0.08)] font-mono">
      <div className="flex justify-between items-center mb-4">
        <span className="text-xs font-bold text-[#E6EDF3] tracking-widest uppercase">
          SUBSYSTEM TELEMETRY MATRIX
        </span>
        <span className="text-[10px] text-[#00F0FF]">{data.length} ACTIVE NODES</span>
      </div>

      {/* Custom Table Container */}
      <div
        className="relative w-full overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMousePos((prev) => ({ ...prev, show: false }))}
      >
        {/* Mouse Hover Glow Line */}
        {mousePos.show && (
          <div
            className="absolute left-0 right-0 h-10 bg-[#00F0FF]/5 pointer-events-none transition-all duration-75 border-y border-[#00F0FF]/20"
            style={{ top: `${mousePos.y - 20}px` }}
          />
        )}

        {/* Table Header */}
        <div className="grid grid-cols-6 border-b border-[rgba(0,240,255,0.2)] pb-2 text-[10px] text-[#8B949E] uppercase tracking-wider font-bold">
          {table.getHeaderGroups().map((headerGroup) =>
            headerGroup.headers.map((header) => (
              <div key={header.id}>
                {flexRender(header.column.columnDef.header, header.getContext())}
              </div>
            ))
          )}
        </div>

        {/* Animated Stagger Table Rows */}
        <div className="divide-y divide-[rgba(0,240,255,0.08)]">
          {table.getRowModel().rows.map((row, index) => (
            <motion.div
              key={row.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08, duration: 0.25 }}
              className="grid grid-cols-6 py-3 text-xs items-center hover:bg-[#00F0FF]/15 transition-colors cursor-pointer"
            >
              {row.getVisibleCells().map((cell) => (
                <div key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
