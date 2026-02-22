import React, { useState, useMemo } from "react";
import {
    View,
    Text,
    SectionList,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    StatusBar,
    Alert,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import {
    createMonthIfNotExists,
    deleteCard,
} from "../slices/expenseSlice";
import { logout } from "../slices/authSlice";
import ExpenseModal from "../components/ExpenseModal";

export default function HomeScreen() {

    const dispatch = useDispatch();
    const user = useSelector(state => state.auth.user);

    const expensesByMonth =  useSelector(state => state.expense.expensesByMonth) || {};
    const [modalData, setModalData] = useState(null);


    /* NORMALIZE DATA FOR SECTION LIST */
    const sections = useMemo(() => {
        const result = [];
        const keys = Object.keys(expensesByMonth);
        keys.sort((a, b) => b.localeCompare(a));

        keys.forEach(monthKey => {
            let cards =
                expensesByMonth[monthKey];

            if (!Array.isArray(cards))
                cards = [];
            cards = cards.filter(
                card =>  card && typeof card === "object" &&  card.id);

            result.push({
                title: monthKey,
                data: cards,
            });
        });
        return result;
    }, [expensesByMonth]);

    /* ADD CARD */
    const handleAddCard = () => {
        const now = new Date();
        const monthKey =
            `${now.getFullYear()}-${String(
                now.getMonth() + 1
            ).padStart(2, "0")}`;
        dispatch(createMonthIfNotExists({monthKey,}));
        setModalData({
            mode: "add",
            monthKey,
            card: null,
            key: Date.now().toString(),
        });
    };

    /* EDIT CARD */
    const handleEditCard = (
        monthKey,
        card
    ) => {
        setModalData({
            mode: "edit",
            monthKey,
            card,
            key: Date.now().toString(),
        });
    };

    /* DELETE CARD */
    const handleDeleteCard = (
        monthKey,
        cardId
    ) => {
        Alert.alert(
            "Delete Card",
            "Are you sure you want to delete this card?",
            [
                { text: "Cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () =>
                        dispatch(
                            deleteCard({
                                monthKey,
                                cardId,
                            })
                        ),
                },
            ]
        );
    };

    /* LOGOUT */
    const handleLogout = () => {
        Alert.alert(
            "Logout",
            "Are you sure?",
            [
                { text: "Cancel" },
                {
                    text: "Logout",
                    onPress: () =>
                        dispatch(logout()),
                },
            ]
        );
    };


    /* RENDER CARD */
    const renderCard = ({
        item,
        section,
    }) => {
        const expenses =
            Array.isArray(item.expenses)
                ? item.expenses
                : [];
        const total = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
        const remaining = Number(item.salary || 0) - total;

        return (
            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.cardTitle}>
                            {item.title ||  "Untitled"}
                        </Text>
                        <Text style={styles.text}>
                            Salary ₹{item.salary || 0}
                        </Text>

                        <Text style={styles.text}>
                            Expense ₹{total}
                        </Text>

                        <Text style={styles.remaining}>
                            Remaining ₹{remaining}
                        </Text>
                    </View>

                    {/* ICONS */}
                    <View style={styles.iconColumn}>
                        <TouchableOpacity
                            onPress={() =>
                                handleEditCard(
                                    section.title,
                                    item
                                )
                            }
                        >
                            <Text style={styles.editIcon}>
                                ✏️
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() =>
                                handleDeleteCard(
                                    section.title,
                                    item.id
                                )
                            }
                        >
                            <Text style={styles.deleteIcon}>
                                🗑️
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        );
    };


    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content"/>
            <View style={styles.container}>

                {/* HEADER */}
                <View style={styles.header}>
                    <View style={{ marginTop: 20 }}>
                        <Text style={styles.welcome}>
                            Welcome
                        </Text>
                        <Text style={styles.username}>
                            {user?.name ||  "User"}
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.logoutButton}
                        onPress={handleLogout}
                    >
                        <Text style={styles.logoutText}>
                            Logout
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* ADD BUTTON */}
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={handleAddCard}
                >
                    <Text style={styles.buttonText}>
                        + Add Expense Card
                    </Text>
                </TouchableOpacity>

                {/* SECTION LIST */}
                <SectionList
                    sections={sections}
                    keyExtractor={(
                        item,
                        index
                    ) =>
                        item?.id
                            ? item.id.toString()
                            : index.toString()
                    }
                    renderItem={renderCard}
                    renderSectionHeader={({
                        section,
                    }) => (
                        <Text style={styles.section}>
                            {section.title}
                        </Text>
                    )}
                    ListEmptyComponent={() => (
                        <Text style={styles.empty}>
                            No cards added yet
                        </Text>
                    )}
                    showsVerticalScrollIndicator={
                        false
                    }
                />


                {/* MODAL */}
                {modalData && (
                    <ExpenseModal
                        key={modalData.key}
                        modalData={modalData}
                        onClose={() =>
                            setModalData(null)
                        }
                    />
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: "#34eb61"
    },
    container: {
        flex: 1,
        padding: 16
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
        marginTop: 15,
    },
    welcome: {
        fontSize: 14,
        color: "#065f46",
        fontWeight: 'bold'
    },
    username: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#064e3b"
    },
    logoutButton: {
        backgroundColor: "#ef4444",
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8
    },
    logoutText: {
        color: "#fff",
        fontWeight: "bold"
    },
    addButton: {
        backgroundColor: "#349beb",
        padding: 14,
        borderRadius: 10,
        marginBottom: 10
    },
    buttonText: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "bold"
    },
    card: {
        backgroundColor: "#f0fff4",
        padding: 16,
        borderRadius: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#22c55e"
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 5,
        color: "#064e3b"
    },
    text: {
        color: "#065f46"
    },
    remaining: {
        fontWeight: "bold",
        color: "#059669"
    },
    iconColumn: {
        justifyContent: "space-between",
        alignItems: "center"
    },
    editIcon: {
        fontSize: 20,
        marginBottom: 10,
        color: "#349beb"
    },
    deleteIcon: {
        fontSize: 20,
        color: "#ef4444"
    },
    section: {
        fontWeight: "bold",
        marginVertical: 5,
        color: "#064e3b"
    },
    empty: {
        textAlign: "center",
        marginTop: 40,
        color: "#064e3b"
    }
});