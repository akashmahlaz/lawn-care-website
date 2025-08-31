"use client"

import React, { useId, useState } from "react"

const SERVICE_OPTIONS = [
  "Lawn Mowing",
  "Garden Maintenance",
  "Hedge Trimming",
  "Pruning",
  "Gutter Cleaning",
  "Rubbish Removal",
  "Other",
]

export function ContactForm() {
  const id = useId()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [message, setMessage] = useState("")
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [otherService, setOtherService] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [error, setError] = useState<string | null>(null)

  function toggleService(value: string) {
    setSelectedServices((prev) => (prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value]))
  }

  function validate() {
    if (!name.trim()) return "Please enter your name"
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please enter a valid email"
    if (!address.trim()) return "Please enter the job address"
    if (selectedServices.length === 0) return "Please choose at least one service"
    return null
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const v = validate()
    if (v) {
      setError(v)
      return
    }

    const services = selectedServices.includes("Other") && otherService.trim() ? [...selectedServices.filter(s => s !== "Other"), otherService.trim()] : selectedServices

    const payload = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      services,
      message: message.trim(),
    }

    try {
      setStatus("loading")
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const json = await res.json()
      if (json.ok) {
        setStatus("success")
        setName("")
        setEmail("")
        setPhone("")
        setAddress("")
        setMessage("")
        setSelectedServices([])
        setOtherService("")
        setError(null)
      } else {
        setStatus("error")
        setError(json.error || "Failed to submit the form")
      }
    } catch (err) {
      setStatus("error")
      setError("Network error, please try again later")
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded border border-slate-500/20 bg-white p-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="mb-1 block text-sm font-medium text-slate-900">
            Name
          </label>
          <input
            id={`${id}-name`}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded border border-slate-500/30 px-3 py-2 text-sm text-slate-900 placeholder-slate-500"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="mb-1 block text-sm font-medium text-slate-900">
            Email
          </label>
          <input
            id={`${id}-email`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
            className="w-full rounded border border-slate-500/30 px-3 py-2 text-sm text-slate-900 placeholder-slate-500"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="mb-1 block text-sm font-medium text-slate-900">
            Phone
          </label>
          <input
            id={`${id}-phone`}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded border border-slate-500/30 px-3 py-2 text-sm text-slate-900 placeholder-slate-500"
            placeholder="e.g. +64 21 123 4567"
          />
        </div>
        <div>
          <label htmlFor={`${id}-address`} className="mb-1 block text-sm font-medium text-slate-900">
            Job address
          </label>
          <input
            id={`${id}-address`}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
            className="w-full rounded border border-slate-500/30 px-3 py-2 text-sm text-slate-900 placeholder-slate-500"
            placeholder="Street, suburb, city"
          />
        </div>
      </div>

      <fieldset className="mt-2">
        <legend className="mb-2 text-sm font-medium text-slate-900">Which services do you need?</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {SERVICE_OPTIONS.map((s) => (
            <label key={s} className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={selectedServices.includes(s)}
                onChange={() => toggleService(s)}
                className="h-4 w-4 rounded border-slate-300 text-green-600"
              />
              <span className="text-slate-700">{s}</span>
            </label>
          ))}
        </div>
        {selectedServices.includes("Other") && (
          <div className="mt-2">
            <label htmlFor={`${id}-other`} className="mb-1 block text-sm font-medium text-slate-900">
              Please specify
            </label>
            <input
              id={`${id}-other`}
              value={otherService}
              onChange={(e) => setOtherService(e.target.value)}
              className="w-full rounded border border-slate-500/30 px-3 py-2 text-sm text-slate-900 placeholder-slate-500"
              placeholder="Describe the service"
            />
          </div>
        )}
      </fieldset>

      <div>
        <label htmlFor={`${id}-message`} className="mb-1 block text-sm font-medium text-slate-900">
          Message (optional)
        </label>
        <textarea
          id={`${id}-message`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          className="w-full rounded border border-slate-500/30 px-3 py-2 text-sm text-slate-900 placeholder-slate-500"
          placeholder="Any details that will help us prepare an accurate quote"
        />
      </div>

      {error && <p className="text-sm font-medium text-amber-500">{error}</p>}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center rounded bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
        >
          {status === "loading" ? "Sending…" : "Request a quote"}
        </button>
        <a
          href="tel:+64211121761"
          className="rounded border border-slate-500/30 px-5 py-2.5 text-center text-sm font-semibold text-slate-900 hover:opacity-80"
        >
          Call: +64 21 112 1761
        </a>
      </div>

      {status === "success" && <p className="text-sm font-medium text-green-600">Thanks — we received your request.</p>}
      {status === "error" && <p className="text-sm font-medium text-amber-500">There was a problem submitting the form.</p>}
    </form>
  )
}
