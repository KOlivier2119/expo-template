import { useDrawer } from "@/components/drawer-content";
import { Icon } from "@/components/icon";
import { StackHeaderButton } from "@/components/stack-header-button";
import { formatTimeAgo, type Item, MOCK_ITEMS } from "@/utils/mock-items";
import { Link, Stack, useRouter } from "expo-router";
import {
    ChevronRight,
    Menu,
    Search,
    SlidersHorizontal,
    SquarePen,
    Star,
} from "lucide-react-native";
import { useCallback, useMemo, useState } from "react";
import {
    Alert,
    FlatList,
    Pressable,
    Text,
    TextInput,
    View,
} from "react-native";
import { useCSSVariable } from "uniwind";

type Filter = "all" | "starred";

function ItemRow({
  item,
  onRename,
  onDelete,
  onStar,
}: {
  item: Item;
  onRename: () => void;
  onDelete: () => void;
  onStar: () => void;
}) {
  const showActions = () => {
    Alert.alert(item.title, undefined, [
      {
        text: item.starred ? "Unstar" : "Star",
        onPress: onStar,
      },
      { text: "Rename", onPress: onRename },
      { text: "Delete", style: "destructive", onPress: onDelete },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  return (
    <Link href={`/item/${item.id}`} asChild>
      <Pressable
        className="flex-row items-center px-5 py-4 active:bg-card"
        onLongPress={showActions}
      >
        <View className="flex-1 gap-0.5 mr-3">
          <Text numberOfLines={1} className="text-[17px] text-foreground">
            {item.title}
          </Text>
          <Text numberOfLines={1} className="text-[13px] text-muted-foreground">
            {item.subtitle} · {formatTimeAgo(item.daysAgo)}
          </Text>
        </View>
        <Icon icon={ChevronRight} className="w-2.5 h-4 text-muted-foreground" />
      </Pressable>
    </Link>
  );
}

function EmptySearch({ query }: { query: string }) {
  return (
    <View className="flex-1 items-center justify-center pt-32 gap-2">
      <Icon icon={Search} className="w-10 h-10 text-muted-foreground" />
      <Text className="text-[17px] text-muted-foreground text-center px-10">
        No results found for &ldquo;{query}&rdquo;
      </Text>
    </View>
  );
}

export default function ItemsScreen() {
  const router = useRouter();
  const { openDrawer } = useDrawer();
  const mutedForeground = useCSSVariable("--app-muted-foreground") as string;
  const [search, setSearch] = useState("");
  const [items, setItems] = useState(MOCK_ITEMS);
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    let results = items;
    if (filter === "starred") {
      results = results.filter((c) => c.starred);
    }
    if (search) {
      const q = search.toLowerCase();
      results = results.filter((c) => c.title.toLowerCase().includes(q));
    }
    return results;
  }, [search, items, filter]);

  const showFilterMenu = useCallback(() => {
    Alert.alert("Filter", undefined, [
      {
        text: "All items",
        onPress: () => setFilter("all"),
      },
      {
        text: "Starred",
        onPress: () => setFilter("starred"),
      },
      { text: "Cancel", style: "cancel" },
    ]);
  }, []);

  const handleRename = useCallback((item: Item) => {
    Alert.prompt(
      "Rename",
      undefined,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "OK",
          onPress: (newTitle?: string) => {
            if (newTitle?.trim()) {
              setItems((prev) =>
                prev.map((c) =>
                  c.id === item.id ? { ...c, title: newTitle.trim() } : c,
                ),
              );
            }
          },
        },
      ],
      "plain-text",
      item.title,
    );
  }, []);

  const handleDelete = useCallback((item: Item) => {
    Alert.alert("Delete", `Delete "${item.title}"?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setItems((prev) => prev.filter((c) => c.id !== item.id));
        },
      },
    ]);
  }, []);

  const handleStar = useCallback((item: Item) => {
    setItems((prev) =>
      prev.map((c) => (c.id === item.id ? { ...c, starred: !c.starred } : c)),
    );
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <StackHeaderButton
              icon={Menu}
              onPress={openDrawer}
              accessibilityLabel="Open drawer"
              className="p-2 -ml-1 active:opacity-60"
            />
          ),
          headerRight: () => (
            <View className="flex-row items-center">
              <StackHeaderButton
                icon={SlidersHorizontal}
                onPress={showFilterMenu}
                accessibilityLabel="Filter items"
              />
              <StackHeaderButton
                icon={SquarePen}
                onPress={() => router.navigate("/")}
                accessibilityLabel="New"
                className="p-2 -mr-1 active:opacity-60"
              />
            </View>
          ),
          ...(process.env.EXPO_OS === "ios"
            ? {
                headerSearchBarOptions: {
                  placeholder: "Search",
                  hideWhenScrolling: false,
                  onChangeText: (event) =>
                    setSearch(event.nativeEvent.text),
                  onCancelButtonPress: () => setSearch(""),
                },
              }
            : {}),
        }}
      />

      {process.env.EXPO_OS === "android" && (
        <View className="px-4 py-2 border-b border-border bg-background">
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search"
            placeholderTextColor={mutedForeground}
            className="text-[17px] text-foreground py-2"
            clearButtonMode="while-editing"
          />
        </View>
      )}
      {filter === "starred" && (
        <View className="flex-row items-center gap-2 px-5 py-2 bg-secondary">
          <Icon icon={Star} className="w-4 h-4 text-yellow-500" />
          <Text className="text-[13px] text-muted-foreground">
            Showing starred items
          </Text>
        </View>
      )}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentInsetAdjustmentBehavior="automatic"
        automaticallyAdjustContentInsets
        automaticallyAdjustsScrollIndicatorInsets
        automaticallyAdjustKeyboardInsets
        contentContainerClassName="android:pb-safe pb-0"
        renderItem={({ item }) => (
          <ItemRow
            item={item}
            onRename={() => handleRename(item)}
            onDelete={() => handleDelete(item)}
            onStar={() => handleStar(item)}
          />
        )}
        ListEmptyComponent={search ? <EmptySearch query={search} /> : null}
      />
    </>
  );
}
