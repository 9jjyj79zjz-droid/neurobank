import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
} from "react-native";

type Tab = "Home" | "Cards" | "Activity" | "Profile";

const GOLD = "#D8B66A";
const MUTED = "#858991";
const PANEL = "#15191F";

const transactions = [
  { title: "Coffee House", detail: "Today · 10:42", amount: "− €4.80", symbol: "☕", positive: false },
  { title: "Salary · Demo", detail: "Yesterday · 09:00", amount: "+ €2,400.00", symbol: "↗", positive: true },
  { title: "Market Place", detail: "Yesterday · 18:26", amount: "− €38.25", symbol: "▣", positive: false },
];

function Action({ icon, label, onPress }: { icon: string; label: string; onPress: () => void }) {
  return (
    <Pressable style={styles.action} onPress={onPress}>
      <View style={styles.actionIcon}><Text style={styles.actionGlyph}>{icon}</Text></View>
      <Text style={styles.actionLabel}>{label}</Text>
    </Pressable>
  );
}

export default function App() {
  const [tab, setTab] = useState<Tab>("Home");
  const [visible, setVisible] = useState(true);
  const [notice, setNotice] = useState("");

  const showDemoNotice = (message: string) => setNotice(message);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0D10" />
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>NEURO<Text style={styles.brandGold}>BANK</Text></Text>
            <Text style={styles.tagline}>YOUR MONEY. YOUR CONTROL.</Text>
          </View>
          <Pressable style={styles.avatar} onPress={() => setTab("Profile")}>
            <Text style={styles.avatarText}>N</Text>
          </Pressable>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          {tab === "Home" && (
            <>
              <View style={styles.demoPill}><View style={styles.dot} /><Text style={styles.demoText}>DEMO ACCOUNT</Text></View>
              <Text style={styles.eyebrow}>TOTAL BALANCE</Text>
              <View style={styles.balanceRow}>
                <Text style={styles.balance}>{visible ? "€12,840.50" : "€ ••••••"}</Text>
                <Pressable onPress={() => setVisible(!visible)} style={styles.eyeButton}>
                  <Text style={styles.eye}>{visible ? "◉" : "◎"}</Text>
                </Pressable>
              </View>
              <Text style={styles.change}>↗  +2.4% <Text style={styles.muted}>this month · sample data</Text></Text>

              <View style={styles.card}>
                <View style={styles.cardTop}>
                  <Text style={styles.cardBrand}>NEUROBANK</Text>
                  <Text style={styles.cardContactless}>)))</Text>
                </View>
                <View style={styles.chip}><View style={styles.chipLine} /><View style={styles.chipLine} /></View>
                <Text style={styles.cardNumber}>••••  ••••  ••••  2048</Text>
                <View style={styles.cardBottom}>
                  <View><Text style={styles.cardCaption}>CARD HOLDER</Text><Text style={styles.cardValue}>YOUR NAME</Text></View>
                  <View><Text style={styles.cardCaption}>EXPIRES</Text><Text style={styles.cardValue}>•• / ••</Text></View>
                  <Text style={styles.visa}>VISA</Text>
                </View>
              </View>

              <View style={styles.actions}>
                <Action icon="↗" label="Transfer" onPress={() => showDemoNotice("Transfers will be added in a future demo build.")} />
                <Action icon="＋" label="Top up" onPress={() => showDemoNotice("Demo top-ups are not connected yet.")} />
                <Action icon="▤" label="Details" onPress={() => setTab("Cards")} />
                <Action icon="•••" label="More" onPress={() => setTab("Profile")} />
              </View>

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recent activity</Text>
                <Pressable onPress={() => setTab("Activity")}><Text style={styles.seeAll}>SEE ALL</Text></Pressable>
              </View>
              {transactions.slice(0, 3).map((item, index) => (
                <View style={styles.transaction} key={index}>
                  <View style={styles.transactionIcon}><Text style={styles.transactionGlyph}>{item.symbol}</Text></View>
                  <View style={styles.transactionInfo}><Text style={styles.transactionTitle}>{item.title}</Text><Text style={styles.transactionDetail}>{item.detail}</Text></View>
                  <Text style={[styles.amount, item.positive && styles.positive]}>{item.amount}</Text>
                </View>
              ))}
            </>
          )}

          {tab === "Cards" && (
            <>
              <Text style={styles.pageTitle}>Your cards</Text>
              <Text style={styles.pageSubtitle}>A preview of your NEUROBANK card.</Text>
              <View style={[styles.card, styles.largeCard]}>
                <View style={styles.cardTop}><Text style={styles.cardBrand}>NEUROBANK</Text><Text style={styles.cardContactless}>)))</Text></View>
                <View style={styles.chip}><View style={styles.chipLine} /><View style={styles.chipLine} /></View>
                <Text style={styles.cardNumber}>••••  ••••  ••••  2048</Text>
                <View style={styles.cardBottom}><View><Text style={styles.cardCaption}>CARD HOLDER</Text><Text style={styles.cardValue}>YOUR NAME</Text></View><View><Text style={styles.cardCaption}>EXPIRES</Text><Text style={styles.cardValue}>•• / ••</Text></View><Text style={styles.visa}>VISA</Text></View>
              </View>
              <View style={styles.infoPanel}><Text style={styles.panelTitle}>Virtual demo card</Text><Text style={styles.panelText}>This card is visual only. It has no real card number and cannot be used for purchases or cash withdrawals.</Text></View>
              <Pressable style={styles.outlineButton} onPress={() => showDemoNotice("Card controls are planned for a future build.")}><Text style={styles.outlineButtonText}>CARD SETTINGS</Text></Pressable>
            </>
          )}

          {tab === "Activity" && (
            <>
              <Text style={styles.pageTitle}>Activity</Text>
              <Text style={styles.pageSubtitle}>Your latest sample transactions.</Text>
              {transactions.map((item, index) => (
                <View style={styles.transaction} key={index}>
                  <View style={styles.transactionIcon}><Text style={styles.transactionGlyph}>{item.symbol}</Text></View>
                  <View style={styles.transactionInfo}><Text style={styles.transactionTitle}>{item.title}</Text><Text style={styles.transactionDetail}>{item.detail}</Text></View>
                  <Text style={[styles.amount, item.positive && styles.positive]}>{item.amount}</Text>
                </View>
              ))}
              <Text style={styles.footnote}>All activity shown here is fictional demo data.</Text>
            </>
          )}

          {tab === "Profile" && (
            <>
              <Text style={styles.pageTitle}>Profile</Text>
              <Text style={styles.pageSubtitle}>Manage your demo experience.</Text>
              <View style={styles.infoPanel}>
                <Text style={styles.panelTitle}>Demo user</Text>
                <Text style={styles.panelText}>Your NEUROBANK prototype profile. Account registration and secure sign-in are not connected yet.</Text>
              </View>
              {["Personal details", "Security", "Notifications", "Help & support"].map((item) => (
                <Pressable style={styles.profileRow} key={item} onPress={() => showDemoNotice(item + " will be available in a later build.")}>
                  <Text style={styles.profileLabel}>{item}</Text><Text style={styles.chevron}>›</Text>
                </Pressable>
              ))}
            </>
          )}
          {notice ? <Pressable style={styles.notice} onPress={() => setNotice("")}><Text style={styles.noticeText}>{notice}  ×</Text></Pressable> : null}
          <Text style={styles.disclaimer}>NEUROBANK IS A DEMONSTRATION PROJECT. NO REAL MONEY OR BANKING SERVICES.</Text>
        </ScrollView>

        <View style={styles.tabBar}>
          {(["Home", "Cards", "Activity", "Profile"] as Tab[]).map((item) => (
            <Pressable key={item} style={styles.tabItem} onPress={() => { setTab(item); setNotice(""); }}>
              <Text style={[styles.tabIcon, tab === item && styles.tabActive]}>{item === "Home" ? "⌂" : item === "Cards" ? "▭" : item === "Activity" ? "◷" : "○"}</Text>
              <Text style={[styles.tabLabel, tab === item && styles.tabActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0B0D10" },
  container: { flex: 1, backgroundColor: "#0B0D10" },
  header: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 18, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  brand: { color: "#F4F1E9", fontSize: 22, fontWeight: "800", letterSpacing: 2 },
  brandGold: { color: GOLD },
  tagline: { color: MUTED, fontSize: 8, letterSpacing: 2.2, marginTop: 4 },
  avatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: "#594A2E", backgroundColor: "#211D15", alignItems: "center", justifyContent: "center" },
  avatarText: { color: GOLD, fontWeight: "700", fontSize: 16 },
  content: { paddingHorizontal: 24, paddingBottom: 28 },
  demoPill: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#51452D", borderRadius: 20, paddingHorizontal: 10, paddingVertical: 6, marginTop: 4, marginBottom: 24 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: GOLD, marginRight: 7 },
  demoText: { color: GOLD, fontSize: 9, letterSpacing: 1.5, fontWeight: "700" },
  eyebrow: { color: MUTED, fontSize: 10, letterSpacing: 2, marginBottom: 7 },
  balanceRow: { flexDirection: "row", alignItems: "center" },
  balance: { color: "#F6F3EB", fontSize: 36, fontWeight: "600", letterSpacing: -1.5 },
  eyeButton: { marginLeft: 12, padding: 6 },
  eye: { color: GOLD, fontSize: 18 },
  change: { color: "#82C99B", fontSize: 12, marginTop: 8, marginBottom: 22 },
  muted: { color: MUTED },
  card: { height: 190, borderRadius: 20, padding: 20, overflow: "hidden", backgroundColor: "#29251D", borderWidth: 1, borderColor: "#79643A" },
  largeCard: { height: 220, marginTop: 24, marginBottom: 22 },
  cardTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  cardBrand: { color: "#F2E8CF", fontSize: 13, fontWeight: "800", letterSpacing: 2 },
  cardContactless: { color: GOLD, fontSize: 18, transform: [{ rotate: "90deg" }] },
  chip: { width: 34, height: 26, borderRadius: 6, backgroundColor: "#C9B987", marginTop: 22, padding: 5, justifyContent: "space-around" },
  chipLine: { height: 1, backgroundColor: "#88794F" },
  cardNumber: { color: "#F0E7D1", fontSize: 16, letterSpacing: 2.5, marginTop: 15 },
  cardBottom: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginTop: 14 },
  cardCaption: { color: "#B9AA87", fontSize: 7, letterSpacing: 1.3, marginBottom: 4 },
  cardValue: { color: "#F2E8CF", fontSize: 9, letterSpacing: 1 },
  visa: { color: "#F2E8CF", fontSize: 21, fontWeight: "900", fontStyle: "italic" },
  actions: { flexDirection: "row", justifyContent: "space-between", marginTop: 25, marginBottom: 30 },
  action: { alignItems: "center", width: "23%" },
  actionIcon: { width: 54, height: 54, borderRadius: 18, backgroundColor: PANEL, borderWidth: 1, borderColor: "#272C32", alignItems: "center", justifyContent: "center" },
  actionGlyph: { color: GOLD, fontSize: 22 },
  actionLabel: { color: "#C8C9CC", fontSize: 10, marginTop: 9 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  sectionTitle: { color: "#F3F0E9", fontSize: 18, fontWeight: "600" },
  seeAll: { color: GOLD, fontSize: 9, letterSpacing: 1.3, fontWeight: "700" },
  transaction: { flexDirection: "row", alignItems: "center", paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: "#20242A" },
  transactionIcon: { width: 40, height: 40, borderRadius: 14, backgroundColor: PANEL, alignItems: "center", justifyContent: "center", marginRight: 12 },
  transactionGlyph: { color: GOLD, fontSize: 16 },
  transactionInfo: { flex: 1 },
  transactionTitle: { color: "#ECEAE4", fontSize: 12, fontWeight: "600" },
  transactionDetail: { color: MUTED, fontSize: 10, marginTop: 4 },
  amount: { color: "#E8E5DE", fontSize: 11, fontWeight: "600" },
  positive: { color: "#82C99B" },
  pageTitle: { color: "#F5F1E8", fontSize: 28, fontWeight: "700", marginTop: 20 },
  pageSubtitle: { color: MUTED, fontSize: 12, marginTop: 7, marginBottom: 12 },
  infoPanel: { backgroundColor: PANEL, borderRadius: 16, borderWidth: 1, borderColor: "#272C32", padding: 18, marginTop: 20 },
  panelTitle: { color: "#F1EDE4", fontSize: 14, fontWeight: "700", marginBottom: 8 },
  panelText: { color: "#A4A7AD", fontSize: 12, lineHeight: 19 },
  outlineButton: { borderWidth: 1, borderColor: "#76613A", borderRadius: 12, padding: 15, alignItems: "center", marginTop: 18 },
  outlineButtonText: { color: GOLD, fontSize: 10, fontWeight: "700", letterSpacing: 1.5 },
  footnote: { color: MUTED, fontSize: 10, marginTop: 20, lineHeight: 16 },
  profileRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: "#20242A" },
  profileLabel: { color: "#E8E5DE", fontSize: 13 },
  chevron: { color: GOLD, fontSize: 20 },
  notice: { backgroundColor: "#29251D", borderColor: "#76613A", borderWidth: 1, padding: 12, borderRadius: 10, marginTop: 18 },
  noticeText: { color: "#E9D7AC", fontSize: 11, lineHeight: 16 },
  disclaimer: { color: "#666B73", fontSize: 8, letterSpacing: 1, textAlign: "center", lineHeight: 14, marginTop: 28, marginBottom: 12 },
  tabBar: { flexDirection: "row", justifyContent: "space-around", backgroundColor: "#111419", borderTopWidth: 1, borderTopColor: "#252A31", paddingTop: 10, paddingBottom: 8 },
  tabItem: { alignItems: "center", flex: 1 },
  tabIcon: { color: "#747982", fontSize: 19, marginBottom: 4 },
  tabLabel: { color: "#747982", fontSize: 9 },
  tabActive: { color: GOLD },
});