"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle, TrendingUp, Percent } from "lucide-react";

interface PriceCalculatorProps {
  baseCost: number; // Materiales + Mano de Obra + Fijos, sin comisiones
  sellingRate: number; // Comisiones + impuestos como fracción del precio
  suggestedPrice: number | null; // null si el margen pedido es imposible
  profitMargin: number; // % sobre el precio de venta
  onMarginChange: (margin: number) => void;
}

export default function PriceCalculator({ baseCost, sellingRate, suggestedPrice, profitMargin, onMarginChange }: PriceCalculatorProps) {
  const [marketPrice, setMarketPrice] = useState(0);

  // Cuánto quedaría vendiendo al precio de la competencia
  const marketProfit = marketPrice - marketPrice * sellingRate - baseCost;
  const marketMargin = marketPrice > 0 ? (marketProfit / marketPrice) * 100 : 0;

  // Formato moneda
  const f = (n: number) => n.toLocaleString("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">

      {/* Resumen de Costos */}
      <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div>
              <p className="text-xs font-bold text-slate-500 uppercase">Costo Unitario sin Comisiones</p>
              <p className="text-[10px] text-slate-400">(Materiales + Mano de Obra + Estructura)</p>
          </div>
          <div className="text-xl font-bold text-slate-900">
              {f(baseCost)}
          </div>
      </div>

      {/* Margen deseado */}
      <div>
          <label htmlFor="margin" className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Percent className="h-4 w-4 text-blue-600" />
              ¿Cuánto querés ganar sobre cada venta?
          </label>
          <div className="relative">
              <input
                  id="margin"
                  type="number"
                  min="0"
                  max="99"
                  value={profitMargin}
                  className="w-full p-4 text-lg font-bold bg-white border-2 border-slate-200 rounded-2xl focus:border-black outline-none transition-all shadow-sm"
                  onChange={(e) => onMarginChange(Math.max(0, Number(e.target.value)))}
              />
              <span className="absolute right-4 top-4 text-slate-400 font-bold">%</span>
          </div>
      </div>

      {/* Precio sugerido */}
      {suggestedPrice === null ? (
          <div className="p-5 rounded-2xl border bg-red-50 border-red-200 text-sm text-red-700">
              Con {profitMargin}% de ganancia más {(sellingRate * 100).toFixed(1)}% de comisiones e impuestos no hay precio posible. Bajá el margen.
          </div>
      ) : (
          <div className="p-5 rounded-2xl bg-slate-900 text-white flex justify-between items-center">
              <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Precio sugerido</p>
                  <p className="text-[10px] text-slate-500">
                      Ganás {f(suggestedPrice - suggestedPrice * sellingRate - baseCost)} por unidad
                  </p>
              </div>
              <div className="text-3xl font-black">{f(suggestedPrice)}</div>
          </div>
      )}

      {/* Comparación opcional con el mercado */}
      <div>
          <label htmlFor="market" className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-blue-600" />
              ¿A cuánto lo venden tus competidores? (opcional)
          </label>
          <div className="relative">
              <span className="absolute left-4 top-4 text-slate-400 font-bold">$</span>
              <input
                  id="market"
                  type="number"
                  className="w-full pl-8 p-4 text-lg font-bold bg-white border-2 border-slate-200 rounded-2xl focus:border-black outline-none transition-all shadow-sm"
                  placeholder="Ej: 1500"
                  onChange={(e) => setMarketPrice(Number(e.target.value))}
              />
          </div>
      </div>

      {marketPrice > 0 && (
          <div className={`p-5 rounded-2xl border ${marketProfit > 0 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
              <div className="flex items-start gap-3">
                  {marketProfit > 0 ? <CheckCircle className="text-green-600 h-6 w-6 mt-1" /> : <AlertCircle className="text-red-600 h-6 w-6 mt-1" />}
                  <div>
                      <h3 className={`font-bold text-lg ${marketProfit > 0 ? 'text-green-800' : 'text-red-800'}`}>
                          {marketProfit > 0 ? 'A ese precio ganás plata' : 'A ese precio no ganás'}
                      </h3>
                      <p className={`text-sm mt-1 leading-relaxed ${marketProfit > 0 ? 'text-green-700' : 'text-red-700'}`}>
                          {marketProfit > 0
                            ? `Te quedan ${f(marketProfit)} (${marketMargin.toFixed(1)}%) por unidad, ya descontadas comisiones e impuestos.`
                            : `Entre costos, comisiones e impuestos te faltan ${f(Math.abs(marketProfit))} por unidad.`}
                      </p>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
}
