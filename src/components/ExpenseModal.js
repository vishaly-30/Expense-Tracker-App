import React, { useState, useEffect } from "react";
import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
} from "react-native";
import { useDispatch } from "react-redux";
import {
    addCard,
    updateCard,
} from "../slices/expenseSlice";

export default function ExpenseModal({ modalData, onClose }) {

    const dispatch = useDispatch();
    const { monthKey, card, mode } = modalData;

    const [cardTitle, setCardTitle] = useState("");
    const [salary, setSalary] = useState("");
    const [expenseTitle, setExpenseTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [expenses, setExpenses] = useState([]);
    const [editingExpenseId, setEditingExpenseId] = useState(null);

    useEffect(() => {
        if (mode === "edit" && card) {
            setCardTitle(card.title);
            setSalary(card.salary.toString());
            setExpenses(card.expenses);
        }
    }, []);

    /* TOTAL CALCULATION */
    const totalExpense = expenses.reduce(
        (sum, e) => sum + Number(e.amount),
        0
    );

    const remaining = Number(salary || 0) - totalExpense;

    /* ADD OR UPDATE EXPENSE */
    const handleAddExpense = () => {
        if (!expenseTitle || !amount) return;

        if (editingExpenseId) {
            const updated = expenses.map(e =>
                e.id === editingExpenseId
                    ? {
                        ...e,
                        title: expenseTitle,
                        amount: Number(amount),
                    }
                    : e
            );
            setExpenses(updated);
            setEditingExpenseId(null);
        } else {
            setExpenses([
                ...expenses,
                {
                    id: Date.now().toString(),
                    title: expenseTitle,
                    amount: Number(amount),
                },
            ]);
        }

        setExpenseTitle("");
        setAmount("");
    };

    /* EDIT */
    const handleEditExpense = expense => {
        setExpenseTitle(expense.title);
        setAmount(expense.amount.toString());
        setEditingExpenseId(expense.id);
    };

    /* DELETE */
    const handleDeleteExpense = expenseId => {
        setExpenses(expenses.filter(e => e.id !== expenseId));
    };

    /* SAVE */
    const handleSaveCard = () => {
        if (!cardTitle) return;

        const newCard = {
            id: card?.id || Date.now().toString(),
            title: cardTitle,
            salary: Number(salary) || 0,
            expenses,
        };

        if (mode === "edit") {
            dispatch(updateCard({ monthKey, card: newCard }));
        } else {
            dispatch(addCard({ monthKey, card: newCard }));
        }

        onClose();
    };

    return (
        <Modal
            visible
            transparent
            animationType="slide"
        >
            {/* BACKGROUND OVERLAY */}
            <View style={styles.modalOverlay}>

                {/* MODAL CONTAINER */}
                <View style={styles.container}>

                    <Text style={styles.header}>
                        {mode === "edit"
                            ? "Update Expense Card"
                            : "Add Expense Card"}
                    </Text>

                    {/* TITLE */}
                    <TextInput
                        style={styles.input}
                        placeholder="Expense For"
                        placeholderTextColor="#999"
                        value={cardTitle}
                        onChangeText={setCardTitle}
                    />

                    {/* SALARY */}
                    <TextInput
                        style={styles.input}
                        placeholder="Salary"
                        placeholderTextColor="#999"
                        keyboardType="numeric"
                        value={salary}
                        onChangeText={setSalary}
                    />

                    {/* TOTAL */}
                    <View style={styles.totalBox}>
                        <Text style={styles.totalText}>
                            Total Expense: ₹{totalExpense}
                        </Text>
                        <Text style={styles.totalText}>
                            Remaining: ₹{remaining}
                        </Text>
                    </View>

                    {/* EXPENSE TITLE */}
                    <TextInput
                        style={styles.input}
                        placeholder="Expense Title"
                        placeholderTextColor="#999"
                        value={expenseTitle}
                        onChangeText={setExpenseTitle}
                    />

                    {/* AMOUNT */}
                    <TextInput
                        style={styles.input}
                        placeholder="Amount"
                        placeholderTextColor="#999"
                        keyboardType="numeric"
                        value={amount}
                        onChangeText={setAmount}
                    />

                    {/* ADD BUTTON */}
                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleAddExpense}
                    >
                        <Text style={styles.buttonText}>
                            {editingExpenseId
                                ? "Update Expense"
                                : "Add Expense"}
                        </Text>
                    </TouchableOpacity>

                    {/* LIST */}
                    <FlatList
                        data={expenses}
                        keyExtractor={item => item.id}
                        style={{ flex: 1 }}
                        contentContainerStyle={{ paddingBottom: 10 }}
                        renderItem={({ item }) => (
                            <View style={styles.expenseRow}>

                                <Text style={styles.expenseTitle}>
                                    {item.title} - ₹{item.amount}
                                </Text>

                                <View style={styles.rowButtons}>

                                    <TouchableOpacity
                                        onPress={() =>
                                            handleEditExpense(item)
                                        }
                                    >
                                        <Text style={styles.edit}>
                                            Edit
                                        </Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        onPress={() =>
                                            handleDeleteExpense(item.id)
                                        }
                                    >
                                        <Text style={styles.delete}>
                                            Delete
                                        </Text>
                                    </TouchableOpacity>

                                </View>

                            </View>
                        )}
                    />

                    {/* SAVE */}
                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleSaveCard}
                    >
                        <Text style={styles.buttonText}>
                            Save Card
                        </Text>
                    </TouchableOpacity>

                    {/* CLOSE */}
                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={onClose}
                    >
                        <Text style={styles.buttonText}>
                            Close
                        </Text>
                    </TouchableOpacity>

                </View>

            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({

    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        justifyContent: "flex-end",
    },

    container: {
        height: "90%",
        backgroundColor: "#34eb61",

        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,

        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,

        overflow: "hidden",   // IMPORTANT: fixes radius clipping

        elevation: 12,
        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowOffset: { width: 0, height: -3 },
        shadowRadius: 8,
    },

    header: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#064e3b",
        marginBottom: 10,
    },

    input: {
        backgroundColor: "#fff",
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 10,
        marginVertical: 6,
        borderWidth: 1,
        borderColor: "#d1d5db",
        fontSize: 15,
        color: "#111827",
    },

    totalBox: {
        backgroundColor: "#ecfdf5",
        padding: 12,
        borderRadius: 10,
        marginVertical: 6,
        borderWidth: 1,
        borderColor: "#10b981",
    },

    totalText: {
        fontWeight: "600",
        color: "#065f46",
    },

    button: {
        backgroundColor: "#349beb",
        paddingVertical: 14,
        borderRadius: 10,
        marginVertical: 6,
        elevation: 3,
    },

    closeButton: {
        backgroundColor: "#ef4444",
        paddingVertical: 14,
        borderRadius: 10,
        marginTop: 6,
        elevation: 3,
        marginBottom: 10, // prevents bottom clipping
    },

    buttonText: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "bold",
        fontSize: 15,
    },

    expenseRow: {
        backgroundColor: "#f0fff4",
        padding: 12,
        borderRadius: 10,
        marginTop: 6,
        borderWidth: 1,
        borderColor: "#22c55e",
    },

    expenseTitle: {
        fontWeight: "600",
        marginBottom: 6,
    },

    rowButtons: {
        flexDirection: "row",
    },

    edit: {
        color: "#349beb",
        fontWeight: "bold",
        marginRight: 16,
    },

    delete: {
        color: "#ef4444",
        fontWeight: "bold",
    },

});