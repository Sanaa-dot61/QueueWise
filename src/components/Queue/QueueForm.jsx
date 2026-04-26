import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { X, Plus, Download } from 'lucide-react'
import { exportQueueingSystemData } from "../../assets/excelFunctions";

// ─── Row component ────────────────────────────────────────────────────────────

const RowItem = ({ label, index, prefix, register, onRemove }) => (
  <div className="grid grid-cols-[140px_1fr_1fr_36px] items-center gap-x-4 gap-y-0">
    <span className="text-sm text-zinc-500 dark:text-zinc-400 truncate">{label}</span>

    <input
      type="number"
      step="any"
      placeholder="Time"
      className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      {...register(`${prefix}.${index}.time`, { required: true })}
    />

    <input
      type="number"
      step="any"
      placeholder="Probability"
      className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      {...register(`${prefix}.${index}.probability`, { required: true })}
    />

    <button
      type="button"
      onClick={onRemove}
      className="flex items-center justify-center w-8 h-8 rounded-md text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
    >
      <X size={14} />
    </button>
  </div>
)

const SectionHeader = ({ title }) => (
  <div className="flex items-center gap-3 mb-1">
    <h2 className="text-lg font-medium text-zinc-900 dark:text-zinc-50">{title}</h2>
    <div className="flex-1 h-px bg-zinc-200 dark:bg-zinc-800" />
  </div>
)

const ColLabels = () => (
  <div className="grid grid-cols-[140px_1fr_1fr_36px] gap-x-4 mb-1">
    <span />
    <span className="text-xs font-medium text-zinc-400 uppercase tracking-wide">Time</span>
    <span className="text-xs font-medium text-zinc-400 uppercase tracking-wide">Probability</span>
    <span />
  </div>
)

const QueueForm = ({
  initialServices = [],
  initialInterarrivals = [],
  initialNumberOfCustomers = 0,
  onDataSubmit,  // 👈 الجديد: عشان نبعت البيانات للـ parent
}) => {
  const { register, handleSubmit } = useForm()
  const [services, setServices] = useState(
    initialServices.length ? initialServices : [{ id: 1 }]
  )
  const [interarrivals, setInterarrivals] = useState(
    initialInterarrivals.length ? initialInterarrivals : [{ id: 1 }]
  )
  const [errorMessage, setErrorMessage] = useState('')

  function handleClick(data) {
    data.services = data.services.map((s) => ({
      time: parseFloat(s.time),
      probability: parseFloat(s.probability),
    }))
    data.interarrivals = data.interarrivals.map((ia) => ({
      time: parseFloat(ia.time),
      probability: parseFloat(ia.probability),
    }))
    data.numberOfCustomers = parseFloat(data.numberOfCustomers)

    const sumSvc = data.services.reduce((acc, s) => acc + s.probability, 0).toFixed(2)
    const sumIA = data.interarrivals.reduce((acc, ia) => acc + ia.probability, 0).toFixed(2)

    if (!data.services.length) return setErrorMessage('Please add at least one service.')
    if (!data.interarrivals.length) return setErrorMessage('Please add at least one interarrival.')
    if (data.services.some((s) => s.time <= 0 || s.probability <= 0) ||
        data.interarrivals.some((ia) => ia.time <= 0 || ia.probability <= 0)) {
      return setErrorMessage('Please enter valid values for all fields.')
    }
    if (sumSvc !== '1.00') return setErrorMessage('Service probabilities must sum to 1.')
    if (sumIA !== '1.00') return setErrorMessage('Interarrival probabilities must sum to 1.')
    if (data.numberOfCustomers <= 0) return setErrorMessage('Please enter a valid number of customers.')

    exportQueueingSystemData(data)
    
    // 👈 الجديد: نبعت البيانات للـ parent component
    if (onDataSubmit) {
      onDataSubmit(data)
    }
    
    setErrorMessage('')
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      onSubmit={handleSubmit(handleClick)}
      className="flex flex-col gap-6 pb-20"
    >
      <div className="flex flex-col gap-3">
        <SectionHeader title="Services" />
        <ColLabels />
        <div className="flex flex-col gap-2">
          {services.map((service, index) => (
            <RowItem
              key={service.id}
              label={`Service ${service.id}`}
              index={index}
              prefix="services"
              register={register}
              onRemove={() => setServices((prev) => prev.filter((s) => s.id !== service.id))}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setServices((prev) => [...prev, { id: prev.length + 1 }])}
          className="self-center inline-flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          <Plus size={14} />
          Add service
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <SectionHeader title="Interarrivals" />
        <ColLabels />
        <div className="flex flex-col gap-2">
          {interarrivals.map((ia, index) => (
            <RowItem
              key={ia.id}
              label={`Interarrival ${ia.id}`}
              index={index}
              prefix="interarrivals"
              register={register}
              onRemove={() => setInterarrivals((prev) => prev.filter((s) => s.id !== ia.id))}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setInterarrivals((prev) => [...prev, { id: prev.length + 1 }])}
          className="self-center inline-flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          <Plus size={14} />
          Add interarrival
        </button>
      </div>

      <div className="flex flex-col gap-1.5 max-w-xs">
        <label htmlFor="numberOfCustomers" className="text-sm text-zinc-600 dark:text-zinc-400 font-medium">
          Number of customers
        </label>
        <input
          id="numberOfCustomers"
          type="number"
          defaultValue={initialNumberOfCustomers}
          className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register('numberOfCustomers', { required: true })}
        />
      </div>

      {errorMessage && (
        <p className="text-sm text-red-600 dark:text-red-400">{errorMessage}</p>
      )}

      <button type="submit" className="self-start inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-blue-600 hover:bg-blue-700 text-white transition-colors">
        <Download size={14} />
        Export data
      </button>
    </motion.form>
  )
}

export default QueueForm