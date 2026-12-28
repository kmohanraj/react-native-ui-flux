import { themedStyles, usePalette, useLabels } from "../theme";
import { useState, type ReactNode } from "react";
import { Text, View, StyleSheet, Pressable } from "react-native";
import { Select, Muted } from "./kit";

const sizes = [20, 50, 100].map((n) => ({
  value: String(n),
  label: String(n),
}));
export type PaginationProps = {
  style?: import("react-native").StyleProp<import("react-native").ViewStyle>;
  count: number;
  page: number;
  pageSize: number;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  pending?: boolean;
};
export function Pagination({
  count,
  page,
  pageSize,
  setPage,
  setPageSize,
  pending = false,
  style,
}: PaginationProps) {
  const labels = useLabels();
  const color = usePalette();
  const styles = useStyles();

  const pages = Math.ceil(count / pageSize);
  if (pageSize <= 0 || count <= Math.min(pageSize, 20)) return null;
  const pageNumbers = Array.from(
    { length: Math.min(3, pages) },
    (_, i) => Math.max(1, Math.min(page - 1, pages - 2)) + i,
  );

  return (
    <View style={[styles.pager, style]}>
      <View style={styles.sizeRow}>
        <Muted>{labels.pageSize}</Muted>
        <Select
          chip="light"
          label={labels.pageSize}
          value={String(pageSize)}
          options={sizes}
          disabled={pending}
          onChange={(value) => {
            if (Number(value) !== pageSize) {
              setPageSize(Number(value));
              setPage(1);
            }
          }}
        />
      </View>
      <Muted>
        {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, count)} / {count}
      </Muted>
      {pages > 1 && (
        <View style={styles.pagerButtons}>
          {[page - 1, ...pageNumbers, page + 1].map((n, i) => {
            const arrow = i === 0 || i === pageNumbers.length + 1;
            const active = !arrow && n === page;
            const disabled = n < 1 || n > pages || pending;
            return (
              <Pressable
                key={i}
                accessibilityRole="button"
                accessibilityLabel={
                  arrow ? (i === 0 ? labels.previous : labels.next) : String(n)
                }
                accessibilityState={{ disabled, selected: active }}
                disabled={disabled}
                onPress={() => setPage(n)}
                style={[
                  styles.pageButton,
                  active && { backgroundColor: color.primaryFill },
                  disabled && { opacity: 0.35 },
                ]}
              >
                <Text
                  style={{
                    fontSize: arrow ? 23 : 15,
                    fontWeight: "600",
                    color: active ? color.white : color.green,
                  }}
                >
                  {arrow ? (i === 0 ? "‹" : "›") : n}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
}
export type PaginatedListProps<T> = {
  items: readonly T[];
  children: (item: T) => ReactNode;
};
export function PaginatedList<T>({ items, children }: PaginatedListProps<T>) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const current = Math.max(
    1,
    Math.min(page, Math.ceil(items.length / pageSize)),
  );
  return (
    <>
      {items.slice((current - 1) * pageSize, current * pageSize).map(children)}
      <Pagination
        count={items.length}
        page={current}
        pageSize={pageSize}
        setPage={setPage}
        setPageSize={setPageSize}
      />
    </>
  );
}
const useStyles = themedStyles((color) =>
  StyleSheet.create({
    sizeRow: {
      flexDirection: "row",
      alignItems: "center",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: 6,
    },
    pager: { alignItems: "center", gap: 8 },
    pagerButtons: { flexDirection: "row", alignItems: "center", gap: 6 },
    pageButton: {
      backgroundColor: color.tint,
      minWidth: 44,
      minHeight: 44,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
    },
  }),
);
