import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  CheckCircle2,
  Package,
  Truck,
  Home,
  Clock,
  XCircle,
  ClipboardCheck,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice, formatDate } from '../../utils/formatters';
import SafeImage from '../../components/common/SafeImage';

const STAGES = [
  { key: 'Order Confirmed', icon: ClipboardCheck },
  { key: 'Processing', icon: Clock },
  { key: 'Preparing', icon: Package },
  { key: 'Shipped', icon: Truck },
  { key: 'Out for Delivery', icon: Truck },
  { key: 'Delivered', icon: Home },
];

export default function OrderTrackingPage() {
  const [searchParams] = useSearchParams();
  const { orders } = useStore();
  const [query, setQuery] = useState(searchParams.get('id') || orders[0]?.id || 'NH-2026-8421');
  const [searchedId, setSearchedId] = useState(searchParams.get('id') || orders[0]?.id || 'NH-2026-8421');

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId) {
      setQuery(paramId);
      setSearchedId(paramId);
    }
  }, [searchParams]);

  const foundOrder = orders.find(
    (o) => o.id.toLowerCase() === searchedId.trim().toLowerCase()
  );

  const isCancelled = foundOrder?.status === 'Cancelled';
  const currentStageIdx = foundOrder
    ? STAGES.findIndex((s) => s.key === foundOrder.status)
    : -1;

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchedId(query);
  };

  return (
    <div className="container-editorial py-12 pb-24 max-w-5xl">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="eyebrow mb-2">White-Glove Logistics</p>
        <h1 className="font-serif text-3xl sm:text-5xl text-secondary">Track Your Order</h1>
        <p className="text-sm text-muted mt-3">
          Enter your Nordhavn Order ID to view real-time crafting, inspection, and delivery milestones.
        </p>

        <form onSubmit={handleSearch} className="mt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Order ID (e.g. NH-2026-8421)"
              className="input-editorial pl-11"
            />
          </div>
          <button type="submit" className="btn-primary px-8 text-xs uppercase tracking-widest">
            Track Order
          </button>
        </form>

        {/* Quick demo order buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
          <span className="text-xs text-muted">Demo Orders:</span>
          {orders.slice(0, 4).map((o) => (
            <button
              key={o.id}
              onClick={() => {
                setQuery(o.id);
                setSearchedId(o.id);
              }}
              className={`text-xs px-3 py-1 border transition-colors ${
                searchedId === o.id
                  ? 'border-secondary bg-secondary text-white'
                  : 'border-border bg-white text-secondary hover:border-accent'
              }`}
            >
              {o.id} ({o.status})
            </button>
          ))}
        </div>
      </div>

      {!foundOrder ? (
        <div className="bg-white border border-border p-12 text-center">
          <p className="font-serif text-2xl text-secondary">Order "{searchedId}" not found</p>
          <p className="text-sm text-muted mt-2">
            Check the Order ID or select one of the demo orders above.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-border p-6 sm:p-10 space-y-10">
          {/* Top summary */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted">Order Number</p>
              <h2 className="font-serif text-2xl sm:text-3xl text-secondary">{foundOrder.id}</h2>
              <p className="text-xs text-muted mt-1">
                Placed on {formatDate(foundOrder.createdAt)} · {foundOrder.deliveryMethod}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <span
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs uppercase tracking-widest font-semibold ${
                  isCancelled
                    ? 'bg-rose-50 text-rose-700 border border-rose-200'
                    : foundOrder.status === 'Delivered'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-primary text-secondary border border-border'
                }`}
              >
                {isCancelled ? <XCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4 text-accent" />}
                {foundOrder.status}
              </span>
              <p className="text-sm font-semibold text-secondary mt-2">
                Total: {formatPrice(foundOrder.total)}
              </p>
            </div>
          </div>

          {/* Visual Progress Timeline */}
          {isCancelled ? (
            <div className="bg-rose-50 border border-rose-200 p-6 flex items-center gap-4 text-rose-800">
              <XCircle className="w-8 h-8 shrink-0" />
              <div>
                <p className="font-serif text-xl">This order has been cancelled</p>
                <p className="text-sm mt-1">
                  If you need assistance or wish to reorder, please contact Nordhavn Concierge.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {STAGES.map((stage, idx) => {
                const completed = idx <= currentStageIdx;
                const active = idx === currentStageIdx;
                const Icon = stage.icon;
                return (
                  <div
                    key={stage.key}
                    className={`p-4 border text-center transition-all ${
                      active
                        ? 'border-accent bg-primary shadow-sm'
                        : completed
                        ? 'border-secondary/30 bg-white'
                        : 'border-border/60 bg-white opacity-50'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center mb-2.5 ${
                        completed ? 'bg-secondary text-white' : 'bg-primary text-muted'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <p className="text-xs font-semibold text-secondary leading-tight">
                      {stage.key}
                    </p>
                    <p className="text-[10px] text-muted mt-1">
                      {active ? 'Current Stage' : completed ? 'Completed' : 'Pending'}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Event Log & Shipment Contents */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-border">
            <div className="lg:col-span-6 space-y-4">
              <h3 className="font-serif text-xl text-secondary">Shipment Activity Log</h3>
              <div className="space-y-4 border-l-2 border-border pl-5">
                {[...(foundOrder.timeline || [])].reverse().map((ev, i) => (
                  <div key={i} className="relative">
                    <span className="w-2.5 h-2.5 rounded-full bg-accent absolute -left-[26px] top-1.5" />
                    <p className="text-sm font-semibold text-secondary">{ev.status}</p>
                    <p className="text-xs text-muted mt-0.5">{ev.note}</p>
                    <p className="text-[11px] text-muted/80 mt-0.5">{ev.date}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <h3 className="font-serif text-xl text-secondary">Items in This Shipment</h3>
              <div className="divide-y divide-border/70 border border-border p-4 bg-primary/40">
                {foundOrder.items.map((item, idx) => (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0 flex items-center gap-3">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 object-cover bg-white shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-secondary truncate">{item.name}</p>
                      <p className="text-xs text-muted">
                        Qty {item.quantity} · {item.selections?.color || 'Standard'}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-secondary">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="text-xs text-muted space-y-1">
                <p>
                  <strong>Recipient:</strong> {foundOrder.customer?.fullName} ({foundOrder.customer?.phone})
                </p>
                <p>
                  <strong>Destination:</strong> {foundOrder.customer?.address}, {foundOrder.customer?.area},{' '}
                  {foundOrder.customer?.city}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

