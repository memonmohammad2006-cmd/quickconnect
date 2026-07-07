import { jsx as _jsx } from "react/jsx-runtime";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { sampleProviders, sampleBookings, sampleTickets, sampleNotifications, sampleLogs } from '../data/sampleData';
const AppContext = createContext(undefined);
export const AppProvider = ({ children }) => {
    const [currentPanel, setCurrentPanel] = useState('public');
    const [currentPage, setCurrentPage] = useState('home');
    const [selectedProvider, setSelectedProviderState] = useState(sampleProviders[0]);
    const [selectedCategory, setSelectedCategory] = useState('Home Cleaning');
    const [selectedBookingForTracking, setSelectedBookingForTracking] = useState(null);
    const [providers, setProviders] = useState(sampleProviders);
    const [bookings, setBookings] = useState(sampleBookings);
    const [tickets, setTickets] = useState(sampleTickets);
    const [notifications, setNotifications] = useState(sampleNotifications);
    const [logs, setLogs] = useState(sampleLogs);
    const [walletBalance, setWalletBalance] = useState(12350);
    const [withdrawRequests, setWithdrawRequests] = useState([
        { id: 'W-001', amount: 5000, status: 'Completed', date: '2026-06-30' },
        { id: 'W-002', amount: 2000, status: 'Pending', date: '2026-07-04' }
    ]);
    const [bookingDraft, setBookingDraft] = useState({
        servicePriority: 'Normal',
        propertyType: 'Home',
        amount: 329,
    });
    // Track the default tracker selection
    useEffect(() => {
        if (!selectedBookingForTracking && bookings.length > 0) {
            setSelectedBookingForTracking(bookings[0]);
        }
    }, [bookings, selectedBookingForTracking]);
    const setPanelAndPage = (panel, page) => {
        setCurrentPanel(panel);
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const setSelectedProvider = (provider) => {
        setSelectedProviderState(provider);
    };
    const addBooking = (booking) => {
        setBookings((prev) => [booking, ...prev]);
        // Also notify provider
        const newNotification = {
            id: `n-${Date.now()}`,
            text: `New booking request received for ${booking.serviceName} from ${booking.customerName}.`,
            time: 'Just now',
            type: 'booking',
            unread: true
        };
        setNotifications((prev) => [newNotification, ...prev]);
        addLog(`Created Booking ${booking.id}`, booking.customerName, 'Customer');
    };
    const updateBookingStatus = (id, status, trackingStep) => {
        setBookings((prev) => prev.map((b) => {
            if (b.id === id) {
                const step = trackingStep !== undefined ? trackingStep : (status === 'Confirmed' ? 1 :
                    status === 'On The Way' ? 2 :
                        status === 'Arriving Soon' ? 3 :
                            status === 'In Progress' ? 4 :
                                status === 'Completed' ? 5 : b.trackingStep);
                // Update selected booking for tracking live updates
                const updated = { ...b, status, trackingStep: step };
                if (selectedBookingForTracking && selectedBookingForTracking.id === id) {
                    setSelectedBookingForTracking(updated);
                }
                // If job completed, update earnings
                if (status === 'Completed' && b.status !== 'Completed') {
                    setWalletBalance((prevBal) => prevBal + b.amount);
                }
                return updated;
            }
            return b;
        }));
        // Notify of status change
        const newNotification = {
            id: `n-${Date.now()}`,
            text: `Booking ${id} status updated to: ${status}.`,
            time: 'Just now',
            type: 'system',
            unread: true
        };
        setNotifications((prev) => [newNotification, ...prev]);
        addLog(`Updated Booking ${id} status to ${status}`, 'Amit Sharma', 'Service Provider');
    };
    const addTicket = (ticket) => {
        setTickets((prev) => [ticket, ...prev]);
        addLog(`Submitted Support Ticket ${ticket.id}`, ticket.name, 'Customer');
    };
    const updateTicketStatus = (id, status) => {
        setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
        addLog(`Resolved Support Ticket ${id}`, 'Admin User', 'Admin');
    };
    const addProvider = (provider) => {
        setProviders((prev) => [provider, ...prev]);
        addLog(`Registered new Service Provider ${provider.name}`, provider.name, 'Service Provider');
    };
    const updateProviderStatus = (id, status) => {
        setProviders((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
        addLog(`Updated Provider ${id} status to ${status}`, 'Admin User', 'Admin');
    };
    const addLog = (action, user = 'System', role = 'System') => {
        const newLog = {
            id: `L-${Date.now().toString().slice(-3)}`,
            user,
            role,
            action,
            timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
            ip: '192.168.1.' + Math.floor(Math.random() * 254 + 1)
        };
        setLogs((prev) => [newLog, ...prev]);
    };
    const clearNotifications = () => {
        setNotifications([]);
    };
    const markNotificationRead = (id) => {
        setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
    };
    const addWithdrawRequest = (amount) => {
        const newRequest = {
            id: `W-${Date.now().toString().slice(-3)}`,
            amount,
            status: 'Pending',
            date: new Date().toISOString().slice(0, 10)
        };
        setWithdrawRequests((prev) => [newRequest, ...prev]);
        setWalletBalance((prev) => prev - amount);
        addLog(`Requested payout of ₹${amount}`, 'Amit Sharma', 'Service Provider');
    };
    return (_jsx(AppContext.Provider, { value: {
            currentPanel,
            currentPage,
            setPanelAndPage,
            selectedProvider,
            setSelectedProvider,
            selectedCategory,
            setSelectedCategory,
            selectedBookingForTracking,
            setSelectedBookingForTracking,
            providers,
            bookings,
            tickets,
            notifications,
            logs,
            walletBalance,
            setWalletBalance,
            withdrawRequests,
            addWithdrawRequest,
            addBooking,
            updateBookingStatus,
            addTicket,
            updateTicketStatus,
            addProvider,
            updateProviderStatus,
            addLog,
            clearNotifications,
            markNotificationRead,
            bookingDraft,
            setBookingDraft,
        }, children: children }));
};
export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
};
