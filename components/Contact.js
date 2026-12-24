"use client";

import { useState } from "react";
import { person } from "../lib/site";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xvoydgqj";

const initialValues = { name: "", email: "", message: "" };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name, using at least 2 characters.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please write a message of at least 10 characters.";
  }
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const onChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const mailtoHref = () => {
    const subject = encodeURIComponent(`Message from ${values.name || "the site"}`);
    const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`);
    return `mailto:${person.email}?subject=${subject}&body=${body}`;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("idle");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Formspree request failed");
      }

      setValues(initialValues);
      setStatus("success");
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title">Let&apos;s build something clear and useful.</h2>
        <p className="section-lead">Send a message or call to talk about a product, a collaboration, or a question.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-details" data-reveal>
          <a className="contact-row" href={person.phoneHref}>
            <span>Phone</span>
            <strong>{person.phoneDisplay}</strong>
          </a>
          <a className="contact-row" href={`mailto:${person.email}`}>
            <span>Email</span>
            <strong>{person.email}</strong>
          </a>
          <a className="contact-row" href={person.linkedin} target="_blank" rel="noopener noreferrer">
            <span>LinkedIn</span>
            <strong>Kaltrim Kodraliu</strong>
          </a>
          <a className="contact-row" href={person.github} target="_blank" rel="noopener noreferrer">
            <span>GitHub</span>
            <strong>kaltrimkodraliu</strong>
          </a>
          <p className="contact-location">{person.location}</p>
        </div>

        <form className="contact-form" onSubmit={onSubmit} noValidate data-reveal>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={onChange}
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name ? (
              <p className="field-error" id="name-error">
                {errors.name}
              </p>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={onChange}
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email ? (
              <p className="field-error" id="email-error">
                {errors.email}
              </p>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="6"
              value={values.message}
              onChange={onChange}
              aria-invalid={errors.message ? "true" : undefined}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message ? (
              <p className="field-error" id="message-error">
                {errors.message}
              </p>
            ) : null}
          </div>
          <button className="button button-primary" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          <div className="form-status" aria-live="polite">
            {status === "success" ? <p className="status-ok">Message sent. I will reply as soon as I can.</p> : null}
            {status === "error" ? (
              <p className="status-error">
                The message could not be sent. <a href={mailtoHref()}>Send it by email</a> or call{" "}
                <a href={person.phoneHref}>{person.phoneDisplay}</a>.
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
