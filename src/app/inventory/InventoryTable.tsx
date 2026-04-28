'use client';

import { useMemo, useState, type ReactNode } from 'react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnFiltersState,
  type FilterFn,
  type SortingState,
} from '@tanstack/react-table';
import type { ProductDto, StockStatus } from '@/application/dtos/ProductDto';
import styles from './inventory.module.css';

/**
 * Client Component — InventoryTable
 *
 * Owns all interactive table state:
 *  - Global filter (matches against name + SKU)
 *  - Column filter on "category" (dropdown)
 *  - Column filter on "stock" for the "only critical stock" toggle,
 *    implemented via a custom FilterFn that reads the pre-computed
 *    stockStatus flag from the DTO (no magic "< 5" numbers in the UI).
 *  - Sorting across every column.
 *
 * Uses TanStack Table v8 stable API:
 *   useReactTable + getCoreRowModel + getSortedRowModel + getFilteredRowModel.
 */

type CategoryOption = string;

interface InventoryTableProps {
  products: ProductDto[];
  categories: CategoryOption[];
  /** Threshold propagated from the domain (Stock.CRITICAL_THRESHOLD). */
  criticalThreshold: number;
}

// ─── Custom filter functions ─────────────────────────────────────────────────

/**
 * Global filter — matches the search term against name and SKU,
 * case-insensitively.
 */
const nameOrSkuFilter: FilterFn<ProductDto> = (row, _columnId, value) => {
  const term = String(value ?? '').trim().toLowerCase();
  if (term.length === 0) return true;
  const { name, sku } = row.original;
  return (
    name.toLowerCase().includes(term) || sku.toLowerCase().includes(term)
  );
};

/**
 * Stock filter — when active (value === true), only rows whose
 * stockStatus is "critical" or "out" pass through.
 */
const criticalStockFilter: FilterFn<ProductDto> = (row, _columnId, value) => {
  if (!value) return true;
  const status = row.original.stockStatus;
  return status === 'critical' || status === 'out';
};

// ─── Column definitions ──────────────────────────────────────────────────────

const columnHelper = createColumnHelper<ProductDto>();

function buildColumns() {
  return [
    columnHelper.accessor('sku', {
      header: 'SKU',
      cell: (info) => <code className={styles.sku}>{info.getValue()}</code>,
    }),
    columnHelper.accessor('name', {
      header: 'Name',
      cell: (info) => <span className={styles.name}>{info.getValue()}</span>,
    }),
    columnHelper.accessor('brand', {
      header: 'Brand',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('priceAmount', {
      id: 'price',
      header: 'Price',
      cell: (info) => {
        const row = info.row.original;
        return formatCurrency(row.priceAmount, row.priceCurrency);
      },
    }),
    columnHelper.accessor('stock', {
      header: 'Stock',
      // The custom filter reads stockStatus from row.original, not the cell value,
      // but attaching it to the stock column is the natural UX mapping.
      filterFn: criticalStockFilter,
      cell: (info) => <StockCell product={info.row.original} />,
    }),
    columnHelper.accessor('category', {
      header: 'Category',
      // Exact-match filter for the category dropdown.
      filterFn: (row, columnId, value) => {
        if (!value) return true;
        return row.getValue(columnId) === value;
      },
      cell: (info) => (
        <span className={styles.categoryPill}>{info.getValue()}</span>
      ),
    }),
  ];
}

// ─── Main component ──────────────────────────────────────────────────────────

export function InventoryTable({
  products,
  categories,
  criticalThreshold,
}: InventoryTableProps): ReactNode {
  const [globalFilter, setGlobalFilter] = useState<string>('');
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = useState<SortingState>([
    { id: 'name', desc: false },
  ]);

  const columns = useMemo(() => buildColumns(), []);

  const table = useReactTable({
    data: products,
    columns,
    state: {
      globalFilter,
      columnFilters,
      sorting,
    },
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    onSortingChange: setSorting,
    globalFilterFn: nameOrSkuFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  // Derive current filter values for controlled inputs
  const categoryFilterValue =
    (table.getColumn('category')?.getFilterValue() as string | undefined) ?? '';
  const criticalOnly = Boolean(
    table.getColumn('stock')?.getFilterValue(),
  );

  const totalRows = products.length;
  const visibleRows = table.getRowModel().rows.length;

  const resetFilters = (): void => {
    setGlobalFilter('');
    setColumnFilters([]);
  };

  return (
    <section className={styles.tableCard} aria-label="Product inventory">
      {/* ─── Toolbar ─────────────────────────────────────────────────── */}
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <SearchIcon />
          <input
            type="search"
            className={styles.search}
            placeholder="Search by name or SKU…"
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            aria-label="Search products"
          />
        </div>

        <label className={styles.selectWrap}>
          <span className={styles.srOnly}>Filter by category</span>
          <select
            className={styles.select}
            value={categoryFilterValue}
            onChange={(e) =>
              table
                .getColumn('category')
                ?.setFilterValue(e.target.value || undefined)
            }
          >
            <option value="">All categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.toggle}>
          <input
            type="checkbox"
            checked={criticalOnly}
            onChange={(e) =>
              table
                .getColumn('stock')
                ?.setFilterValue(e.target.checked ? true : undefined)
            }
          />
          <span className={styles.toggleBox} aria-hidden="true" />
          <span className={styles.toggleLabel}>
            Only critical stock
            <span className={styles.toggleHint}>
              (&lt; {criticalThreshold})
            </span>
          </span>
        </label>

        {(globalFilter || columnFilters.length > 0) && (
          <button
            type="button"
            className={styles.clearBtn}
            onClick={resetFilters}
          >
            Clear filters
          </button>
        )}
      </div>

      {/* ─── Table ──────────────────────────────────────────────────── */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const canSort = header.column.getCanSort();
                  const sorted = header.column.getIsSorted();
                  return (
                    <th
                      key={header.id}
                      scope="col"
                      aria-sort={
                        sorted === 'asc'
                          ? 'ascending'
                          : sorted === 'desc'
                            ? 'descending'
                            : 'none'
                      }
                    >
                      {header.isPlaceholder ? null : (
                        <button
                          type="button"
                          className={`${styles.thButton} ${
                            canSort ? styles.sortable : ''
                          }`}
                          onClick={header.column.getToggleSortingHandler()}
                          disabled={!canSort}
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                          {canSort && (
                            <SortIndicator
                              direction={
                                sorted === 'asc'
                                  ? 'asc'
                                  : sorted === 'desc'
                                    ? 'desc'
                                    : 'none'
                              }
                            />
                          )}
                        </button>
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {visibleRows === 0 ? (
              <tr>
                <td colSpan={columns.length} className={styles.empty}>
                  No products match the current filters.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ─── Footer / row count ─────────────────────────────────────── */}
      <div className={styles.footer}>
        <span>
          Showing <strong>{visibleRows}</strong> of{' '}
          <strong>{totalRows}</strong> products
        </span>
      </div>
    </section>
  );
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function StockCell({ product }: { product: ProductDto }): ReactNode {
  const { stock, stockStatus } = product;
  return (
    <span className={styles.stockCell}>
      <span className={styles.stockNumber}>{stock}</span>
      <StockBadge status={stockStatus} />
    </span>
  );
}

function StockBadge({ status }: { status: StockStatus }): ReactNode {
  if (status === 'ok') return null;
  const isOut = status === 'out';
  return (
    <span
      className={`${styles.badge} ${
        isOut ? styles.badgeDanger : styles.badgeWarn
      }`}
      role="status"
    >
      <span className={styles.badgeDot} aria-hidden="true" />
      {isOut ? 'Out of stock' : 'Low stock'}
    </span>
  );
}

function SortIndicator({
  direction,
}: {
  direction: 'asc' | 'desc' | 'none';
}): ReactNode {
  return (
    <span className={styles.sortIndicator} aria-hidden="true">
      <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
        <path
          d="M5 1.5L8 5H2L5 1.5Z"
          fill="currentColor"
          opacity={direction === 'asc' ? 1 : 0.3}
        />
        <path
          d="M5 10.5L2 7H8L5 10.5Z"
          fill="currentColor"
          opacity={direction === 'desc' ? 1 : 0.3}
        />
      </svg>
    </span>
  );
}

function SearchIcon(): ReactNode {
  return (
    <svg
      className={styles.searchIcon}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="7"
        cy="7"
        r="5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M11 11L14 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ─── Utils ───────────────────────────────────────────────────────────────────

function formatCurrency(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency}`;
  }
}
