import { supabase } from '../lib/supabase';
import { Trade } from '../types';

export const tradeService = {
    async fetchTrades() {
        const { data, error } = await supabase
            .from('trades')
            .select('*')
            .order('date', { ascending: false });

        if (error) {
            console.error('Error fetching trades:', error);
            return [];
        }

        return data.map((trade: any) => ({
            id: trade.id,
            symbol: trade.symbol,
            type: trade.type,
            entryPrice: trade.entry_price,
            stopLoss: trade.stop_loss,
            takeProfit: trade.take_profit,
            timeframe: trade.timeframe,
            strategy: trade.strategy,
            psychology: trade.psychology,
            notes: trade.notes,
            pnl: trade.pnl,
            date: trade.date,
            status: trade.status,
        })) as Trade[];
    },

    async createTrade(trade: Omit<Trade, 'id' | 'pnl'>) {
        const { data, error } = await supabase
            .from('trades')
            .insert([{
                symbol: trade.symbol,
                type: trade.type,
                entry_price: trade.entryPrice,
                stop_loss: trade.stopLoss,
                take_profit: trade.takeProfit,
                timeframe: trade.timeframe,
                strategy: trade.strategy,
                psychology: trade.psychology,
                notes: trade.notes,
                date: trade.date,
                status: trade.status,
            }])
            .select()
            .single();

        if (error) {
            console.error('Error creating trade:', error);
            throw error;
        }

        return data;
    },

    async updateTrade(id: string, trade: Partial<Trade>) {
        const updateData: any = {};
        if (trade.symbol) updateData.symbol = trade.symbol;
        if (trade.type) updateData.type = trade.type;
        if (trade.entryPrice) updateData.entry_price = trade.entryPrice;
        if (trade.stopLoss) updateData.stop_loss = trade.stopLoss;
        if (trade.takeProfit) updateData.take_profit = trade.takeProfit;
        if (trade.timeframe) updateData.timeframe = trade.timeframe;
        if (trade.strategy) updateData.strategy = trade.strategy;
        if (trade.psychology) updateData.psychology = trade.psychology;
        if (trade.notes) updateData.notes = trade.notes;
        if (trade.date) updateData.date = trade.date;
        if (trade.status) updateData.status = trade.status;
        if (trade.pnl !== undefined) updateData.pnl = trade.pnl;

        const { data, error } = await supabase
            .from('trades')
            .update(updateData)
            .eq('id', id)
            .select()
            .single();

        if (error) {
            console.error('Error updating trade:', error);
            throw error;
        }

        return data;
    },

    async fetchStats() {
        const { data, error } = await supabase
            .from('trades')
            .select('pnl, status, type');

        if (error || !data) {
            return { totalPnl: 0, winRate: 0, totalTrades: 0 };
        }

        const totalTrades = data.length;
        const closedTrades = data.filter(t => t.status === 'CLOSED');
        const totalPnl = closedTrades.reduce((acc, t) => acc + (t.pnl || 0), 0);
        const winningTrades = closedTrades.filter(t => (t.pnl || 0) > 0).length;
        const winRate = closedTrades.length > 0 ? (winningTrades / closedTrades.length) * 100 : 0;

        return {
            totalPnl,
            winRate,
            totalTrades
        };
    },

    async getEquityCurve() {
        const { data, error } = await supabase
            .from('trades')
            .select('date, pnl, status')
            .eq('status', 'CLOSED')
            .order('date', { ascending: true });

        if (error || !data) {
            return [];
        }

        let cumulativePnl = 0;
        const chartData = data.map((t: any) => {
            cumulativePnl += (t.pnl || 0);
            return {
                name: new Date(t.date).toLocaleDateString(undefined, { month: 'numeric', day: 'numeric' }),
                value: cumulativePnl,
                originalDate: t.date
            };
        });

        if (chartData.length === 0) return [];

        return chartData;
    }
};
