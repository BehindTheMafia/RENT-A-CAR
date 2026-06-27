import { CalendarBlank, User, Jeep, MapPin, Money, NotePencil, SteeringWheel, Plus, X, Info } from "@phosphor-icons/react";

export function Form({ docType, formData, onChange, onVehiculosChange }) {
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        onChange(name, value);
    };

    const addVehicle = () => {
        onVehiculosChange([
            ...formData.vehiculos, 
            { id: Date.now(), name: '', model: '', days: 1, price: 0 }
        ]);
    };

    const removeVehicle = (id) => {
        onVehiculosChange(formData.vehiculos.filter(v => v.id !== id));
    };

    const handleVehicleChange = (id, field, value) => {
        onVehiculosChange(
            formData.vehiculos.map(v => v.id === id ? { ...v, [field]: value } : v)
        );
    };

    const isProforma = docType === 'proforma';

    // Totals calculations for display
    let subtotal = 0;
    if (isProforma) {
        subtotal = formData.vehiculos.reduce((acc, v) => acc + (parseFloat(v.days || 0) * parseFloat(v.price || 0)), 0);
    } else {
        subtotal = (parseFloat(formData.dias || 0) * parseFloat(formData.precio || 0));
    }
    let extraCost = 0;
    if (formData.hasOtrosServicios) {
        extraCost += (parseFloat(formData.choferDias) || 0) * (parseFloat(formData.choferPrecio) || 0);
        extraCost += (parseFloat(formData.viaticosDias) || 0) * (parseFloat(formData.viaticosPrecio) || 0);
        extraCost += (parseFloat(formData.hospedajeDias) || 0) * (parseFloat(formData.hospedajePrecio) || 0);
    }

    const totalUSD = subtotal + (parseFloat(formData.deposito || 0)) + extraCost;
    const totalNIO = totalUSD * (parseFloat(formData.tasa || 0));

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-8">
            
            {/* Datos del Documento */}
            <section>
                <h2 className="section-title"><CalendarBlank className="text-lg" /> Datos del Documento</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                        <label className="input-label">Fecha de Emisión</label>
                        <input type="date" name="fechaDoc" value={formData.fechaDoc} onChange={handleChange} className="input-field" />
                    </div>
                    {docType === 'factura' && (
                        <div>
                            <label className="input-label text-brand-blue">N.º de Factura *</label>
                            <input type="text" name="facturaNum" value={formData.facturaNum} onChange={handleChange} className="input-field border-brand-blue" placeholder="001-001" />
                        </div>
                    )}
                    {docType === 'contrato' && (
                        <div>
                            <label className="input-label">Ciudad del Contrato</label>
                            <input type="text" name="ciudad" value={formData.ciudad} onChange={handleChange} className="input-field" placeholder="Managua" />
                        </div>
                    )}
                </div>
            </section>

            {/* Datos del Cliente */}
            <section>
                <h2 className="section-title"><User className="text-lg" /> Datos del Cliente</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                        <label className="input-label">Nombre Completo *</label>
                        <input type="text" name="cliente" value={formData.cliente} onChange={handleChange} className="input-field" placeholder="Ej. Juan Pérez" />
                    </div>
                    <div>
                        <label className="input-label">Cédula / RUC</label>
                        <input type="text" name="ruc" value={formData.ruc} onChange={handleChange} className="input-field" placeholder="001-000000-0000X" />
                    </div>
                    <div>
                        <label className="input-label">Correo Electrónico</label>
                        <input type="email" name="correo" value={formData.correo} onChange={handleChange} className="input-field" placeholder="correo@ejemplo.com" />
                    </div>
                    <div>
                        <label className="input-label">Teléfono</label>
                        <input type="text" name="telefono" value={formData.telefono} onChange={handleChange} className="input-field" placeholder="+505 8888-0000" />
                    </div>
                    {!isProforma && (
                        <div className="sm:col-span-2">
                            <label className="input-label">Dirección</label>
                            <input type="text" name="direccion" value={formData.direccion} onChange={handleChange} className="input-field" placeholder="Dirección del cliente" />
                        </div>
                    )}
                </div>

                {docType === 'contrato' && (
                    <div className="mt-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <h3 className="text-xs font-bold text-slate-700 uppercase mb-3 flex items-center gap-1"><SteeringWheel /> Datos del Conductor</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                            <div>
                                <label className="input-label">Persona que conducirá</label>
                                <input type="text" name="conductor" value={formData.conductor} onChange={handleChange} className="input-field" placeholder="Nombre del conductor" />
                            </div>
                        </div>
                    </div>
                )}
            </section>

            {/* Vehículos (PROFORMA MÚLTIPLE) */}
            {isProforma && (
                <section>
                    <h2 className="section-title"><Jeep className="text-lg" /> Detalle de Vehículos</h2>
                    <div className="space-y-3">
                        {formData.vehiculos.map((v, index) => (
                            <div key={v.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 relative">
                                <h4 className="text-xs font-bold text-brand-gold mb-3">Vehículo {index + 1}</h4>
                                {formData.vehiculos.length > 1 && (
                                    <button onClick={() => removeVehicle(v.id)} className="absolute top-3 right-3 text-red-500 hover:text-red-700 bg-red-50 p-1 rounded-md">
                                        <X weight="bold" />
                                    </button>
                                )}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                    <div className="sm:col-span-2 lg:col-span-1">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase">Vehículo</label>
                                        <input type="text" value={v.name} onChange={(e) => handleVehicleChange(v.id, 'name', e.target.value)} className="input-field !py-1.5" placeholder="Ej. Toyota Hilux" />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-bold text-slate-400 uppercase">Modelo/Año</label>
                                        <input type="text" value={v.model} onChange={(e) => handleVehicleChange(v.id, 'model', e.target.value)} className="input-field !py-1.5" placeholder="2024" />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-bold text-slate-400 uppercase">Días</label>
                                        <input type="number" value={v.days} onChange={(e) => handleVehicleChange(v.id, 'days', e.target.value)} className="input-field !py-1.5" placeholder="1" min="1" />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-bold text-slate-400 uppercase">Precio/Día ($)</label>
                                        <input type="number" value={v.price} onChange={(e) => handleVehicleChange(v.id, 'price', e.target.value)} className="input-field !py-1.5" placeholder="0.00" step="0.01" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button onClick={addVehicle} className="mt-3 w-full py-2.5 border-2 border-dashed border-brand-gold text-brand-gold rounded-xl font-bold text-sm hover:bg-yellow-50 transition-colors flex justify-center items-center gap-2">
                        <Plus weight="bold" /> Agregar otro vehículo
                    </button>
                </section>
            )}

            {/* Vehículo Único (NO PROFORMA) */}
            {!isProforma && (
                <section>
                    <h2 className="section-title"><Jeep className="text-lg" /> Datos del Vehículo</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="input-label">Vehículo</label>
                            <input type="text" name="vehiculo" value={formData.vehiculo} onChange={handleChange} className="input-field" placeholder="Toyota Hilux 4x4" />
                        </div>
                        <div>
                            <label className="input-label">Modelo / Año</label>
                            <input type="text" name="modelo" value={formData.modelo} onChange={handleChange} className="input-field" placeholder="2024" />
                        </div>
                        <div>
                            <label className="input-label">Tipo de Vehículo</label>
                            <select name="tipoVehiculo" value={formData.tipoVehiculo} onChange={handleChange} className="input-field">
                                <option value="SUV">SUV</option>
                                <option value="Pickup">Pickup</option>
                                <option value="Sedán">Sedán</option>
                            </select>
                        </div>
                        <div>
                            <label className="input-label">Transmisión</label>
                            <select name="transmision" value={formData.transmision} onChange={handleChange} className="input-field">
                                <option value="">— Seleccionar —</option>
                                <option value="Automática">Automática</option>
                                <option value="Manual">Manual</option>
                                <option value="CVT">CVT</option>
                            </select>
                        </div>
                        <div>
                            <label className="input-label">Placa</label>
                            <input type="text" name="placa" value={formData.placa} onChange={handleChange} className="input-field" placeholder="M-123456" />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="input-label">Detalles / Color / Accesorios</label>
                            <input type="text" name="detalles" value={formData.detalles} onChange={handleChange} className="input-field" placeholder="Color blanco, incluye llanta de repuesto..." />
                        </div>
                    </div>
                </section>
            )}

            {/* Reserva (NO PROFORMA) */}
            {!isProforma && (
                <section>
                    <h2 className="section-title"><MapPin className="text-lg" /> Detalles de la Reserva</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="input-label">Lugar de Recogida</label>
                            <input type="text" name="lugRec" value={formData.lugRec} onChange={handleChange} className="input-field" />
                        </div>
                        <div>
                            <label className="input-label">Lugar de Devolución</label>
                            <input type="text" name="lugDev" value={formData.lugDev} onChange={handleChange} className="input-field" />
                        </div>
                        <div>
                            <label className="input-label">Fecha Recogida</label>
                            <input type="date" name="frec" value={formData.frec} onChange={handleChange} className="input-field" />
                        </div>
                        <div>
                            <label className="input-label">Fecha Devolución</label>
                            <input type="date" name="fdev" value={formData.fdev} onChange={handleChange} className="input-field" />
                        </div>
                        <div>
                            <label className="input-label">Hora Recogida</label>
                            <input type="time" name="hrec" value={formData.hrec} onChange={handleChange} className="input-field" />
                        </div>
                        <div>
                            <label className="input-label">Hora Devolución</label>
                            <input type="time" name="hdev" value={formData.hdev} onChange={handleChange} className="input-field" />
                        </div>
                    </div>
                </section>
            )}

            {/* Accesorios y Entrega (Solo Contrato) */}
            {docType === 'contrato' && (
                <section>
                    <h2 className="section-title"><Jeep className="text-lg" /> Estado y Accesorios (Entrega)</h2>
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="input-label">Nivel de Combustible</label>
                                <input type="text" name="nivelCombustible" value={formData.nivelCombustible} onChange={handleChange} className="input-field" placeholder="Ej. Lleno, 3/4, 1/2..." />
                            </div>
                            <div>
                                <label className="input-label">Observaciones de Entrega</label>
                                <input type="text" name="obsEntrega" value={formData.obsEntrega} onChange={handleChange} className="input-field" placeholder="Detalles de carrocería, pintura..." />
                            </div>
                        </div>
                        
                        <div>
                            <h3 className="text-xs font-bold text-slate-700 uppercase mb-3">Accesorios Incluidos</h3>
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    { key: 'circulacion',  label: 'Circulación' },
                                    { key: 'seguro',       label: 'Seguro' },
                                    { key: 'llave',        label: 'Llave principal' },
                                    { key: 'radio',        label: 'Radio / Multimedia' },
                                    { key: 'camara',       label: 'Cámara de retroceso' },
                                    { key: 'bocina',       label: 'Bocina de retroceso' },
                                    { key: 'antivuelco',   label: 'Antivuelco' },
                                    { key: 'baca',         label: 'Baca' },
                                    { key: 'alogenos',     label: 'Par de alógenos' },
                                    { key: 'traba',        label: 'Traba tuercas' },
                                    { key: 'herramientas', label: 'Herramientas básicas' },
                                    { key: 'gata',         label: 'Gata hidráulica' },
                                    { key: 'repuesto',     label: 'Llanta de repuesto' },
                                    { key: 'triangulos',   label: 'Triángulos de seguridad' },
                                ].map(({ key, label }) => (
                                    <label key={key} className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                                        <input 
                                            type="checkbox" 
                                            checked={!!(formData.accesorios && formData.accesorios[key])} 
                                            onChange={(e) => {
                                                onChange('accesorios', {
                                                    ...formData.accesorios,
                                                    [key]: e.target.checked
                                                });
                                            }}
                                            className="w-4 h-4 text-brand-blue rounded border-slate-300 focus:ring-brand-blue"
                                        />
                                        <span>{label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Montos */}
            <section>
                <h2 className="section-title"><Money className="text-lg" /> Resumen de Montos</h2>
                
                {!isProforma && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                        <div>
                            <label className="input-label">Días de Renta</label>
                            <input type="number" name="dias" value={formData.dias} onChange={handleChange} className="input-field bg-white" placeholder="0" min="0" />
                        </div>
                        <div>
                            <label className="input-label">Monto por Día (USD)</label>
                            <input type="number" name="precio" value={formData.precio} onChange={handleChange} className="input-field bg-white" placeholder="0.00" step="0.01" min="0" />
                        </div>
                        <div>
                            <label className="input-label text-brand-blue">Subtotal Renta (USD)</label>
                            <div className="input-field bg-slate-200 text-slate-500 font-semibold cursor-not-allowed border-transparent">
                                ${subtotal.toFixed(2)}
                            </div>
                        </div>
                    </div>
                )}

                <div className="mb-4">
                    <label className="input-label">Depósito / Anticipo (USD)</label>
                    <input type="number" name="deposito" value={formData.deposito} onChange={handleChange} className="input-field max-w-[200px]" placeholder="0.00" step="0.01" min="0" />
                </div>

                <div className="mb-4">
                    <button 
                        type="button" 
                        onClick={() => onChange('hasOtrosServicios', !formData.hasOtrosServicios)}
                        className={`py-2 px-4 rounded-xl font-bold text-sm transition-colors flex items-center gap-2 ${formData.hasOtrosServicios ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100' : 'bg-blue-50 text-brand-blue border border-blue-200 hover:bg-blue-100'}`}
                    >
                        {formData.hasOtrosServicios ? <X weight="bold" /> : <Plus weight="bold" />}
                        {formData.hasOtrosServicios ? 'Desactivar Servicios Extra' : 'Añadir Servicios Extra (Chofer, Viáticos, Hospedaje)'}
                    </button>
                </div>

                {formData.hasOtrosServicios && (
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-4 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            
                            {/* Chofer */}
                            <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                                <h4 className="text-xs font-bold text-slate-700 uppercase mb-2">Servicio de Chofer</h4>
                                <div className="flex gap-2">
                                    <div className="w-1/2">
                                        <label className="text-[10px] text-slate-400 font-bold uppercase">Días</label>
                                        <input type="number" name="choferDias" value={formData.choferDias} onChange={handleChange} className="input-field !py-1" placeholder="0" min="0" />
                                    </div>
                                    <div className="w-1/2">
                                        <label className="text-[10px] text-slate-400 font-bold uppercase">Precio/Día ($)</label>
                                        <input type="number" name="choferPrecio" value={formData.choferPrecio} onChange={handleChange} className="input-field !py-1" placeholder="0.00" step="0.01" min="0" />
                                    </div>
                                </div>
                            </div>

                            {/* Viáticos */}
                            <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                                <h4 className="text-xs font-bold text-slate-700 uppercase mb-2">Viáticos</h4>
                                <div className="flex gap-2">
                                    <div className="w-1/2">
                                        <label className="text-[10px] text-slate-400 font-bold uppercase">Días</label>
                                        <input type="number" name="viaticosDias" value={formData.viaticosDias} onChange={handleChange} className="input-field !py-1" placeholder="0" min="0" />
                                    </div>
                                    <div className="w-1/2">
                                        <label className="text-[10px] text-slate-400 font-bold uppercase">Precio/Día ($)</label>
                                        <input type="number" name="viaticosPrecio" value={formData.viaticosPrecio} onChange={handleChange} className="input-field !py-1" placeholder="0.00" step="0.01" min="0" />
                                    </div>
                                </div>
                            </div>

                            {/* Hospedaje */}
                            <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                                <h4 className="text-xs font-bold text-slate-700 uppercase mb-2">Hospedaje</h4>
                                <div className="flex gap-2">
                                    <div className="w-1/2">
                                        <label className="text-[10px] text-slate-400 font-bold uppercase">Días</label>
                                        <input type="number" name="hospedajeDias" value={formData.hospedajeDias} onChange={handleChange} className="input-field !py-1" placeholder="0" min="0" />
                                    </div>
                                    <div className="w-1/2">
                                        <label className="text-[10px] text-slate-400 font-bold uppercase">Precio/Día ($)</label>
                                        <input type="number" name="hospedajePrecio" value={formData.hospedajePrecio} onChange={handleChange} className="input-field !py-1" placeholder="0.00" step="0.01" min="0" />
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                )}

                {/* Totales */}
                <div className="mt-4 p-5 bg-brand-blue rounded-xl text-white shadow-inner flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="text-center sm:text-left w-full sm:w-auto">
                        <p className="text-xs text-blue-200 font-bold uppercase tracking-wider mb-1">Total a Pagar</p>
                        <p className="text-3xl font-extrabold text-brand-gold">${totalUSD.toFixed(2)}</p>
                    </div>
                    
                    {!isProforma && (
                        <div className="w-full sm:w-auto border-t sm:border-t-0 sm:border-l border-blue-800/50 pt-4 sm:pt-0 sm:pl-6">
                            <div className="flex items-center gap-3 mb-2">
                                <label className="text-xs text-blue-200 font-bold uppercase">Tasa (C$)</label>
                                <input type="number" name="tasa" value={formData.tasa} onChange={handleChange} className="input-field w-24 h-8 px-2 py-1 text-xs text-black" placeholder="36.50" step="0.01" />
                            </div>
                            <p className="text-xl font-bold text-white text-right">C${totalNIO.toFixed(2)}</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Notas */}
            <section>
                <h2 className="section-title"><NotePencil className="text-lg" /> Notas y Observaciones</h2>
                <div className="space-y-4">
                    <div>
                        <label className="input-label">Notas (Aparece en todos los docs)</label>
                        <textarea name="nota" value={formData.nota} onChange={handleChange} rows="2" className="input-field resize-none" placeholder="Condiciones especiales, detalles extra..."></textarea>
                    </div>
                    {docType === 'factura' && (
                        <div>
                            <label className="input-label">Observaciones (Solo Factura)</label>
                            <textarea name="obs" value={formData.obs} onChange={handleChange} rows="2" className="input-field resize-none" placeholder="Observaciones internas o adicionales..."></textarea>
                        </div>
                    )}
                </div>
                {isProforma && (
                    <p className="text-xs text-slate-400 italic mt-2 flex items-center gap-1">
                        <Info weight="fill" /> La proforma incluirá automáticamente la validez de 10 días.
                    </p>
                )}
            </section>

        </div>
    );
}
