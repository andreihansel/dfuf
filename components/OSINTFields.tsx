'use client';

import React, { useState, useMemo } from 'react';

// All possible OSINT field types
export type OSINTFieldType = 
  | 'fullName' | 'username' | 'email' | 'company' 
  | 'phone' | 'location' | 'jobTitle' | 'ipAddress' 
  | 'technology' | 'productName' | 'cveId' | 'port';

// Validation patterns for OSINT fields
const VALIDATION_PATTERNS: Record<string, { pattern: RegExp; hint: string; example: string }> = {
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    hint: 'Enter a valid email address',
    example: 'john@example.com',
  },
  phone: {
    pattern: /^[\d\s\-+().]{7,20}$/,
    hint: 'Enter a phone number (7-20 digits)',
    example: '+1 555-123-4567',
  },
  ipAddress: {
    pattern: /^(\d{1,3}\.){3}\d{1,3}$|^([0-9a-fA-F]{0,4}:){2,7}[0-9a-fA-F]{0,4}$/,
    hint: 'Enter IPv4 (192.168.1.1) or IPv6 address',
    example: '192.168.1.1 or 2001:db8::1',
  },
  port: {
    pattern: /^(\d{1,5})(,\s*\d{1,5})*$/,
    hint: 'Enter port number(s) 1-65535, comma separated',
    example: '443, 80, 22',
  },
  cveId: {
    pattern: /^CVE-\d{4}-\d{4,}$/i,
    hint: 'Enter CVE format: CVE-YEAR-NUMBER',
    example: 'CVE-2021-44228',
  },
  username: {
    pattern: /^[a-zA-Z0-9_\-.]{2,50}$/,
    hint: 'Enter username (letters, numbers, _, -, .)',
    example: 'johndoe_123',
  },
};

interface OSINTFieldsProps {
  // Basic fields
  fullName: string;
  username: string;
  email: string;
  company: string;
  // Extended fields for multi-engine OSINT
  phone: string;
  location: string;
  jobTitle: string;
  ipAddress: string;
  technology: string;
  productName: string;
  cveId: string;
  port: string;
  // Change handlers for basic fields
  onFullNameChange: (value: string) => void;
  onUsernameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onCompanyChange: (value: string) => void;
  // Change handlers for extended fields
  onPhoneChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onJobTitleChange: (value: string) => void;
  onIpAddressChange: (value: string) => void;
  onTechnologyChange: (value: string) => void;
  onProductNameChange: (value: string) => void;
  onCveIdChange: (value: string) => void;
  onPortChange: (value: string) => void;
  // Optional: highlight which fields are used by current preset
  highlightedFields?: OSINTFieldType[];
  isDark?: boolean;
}

/**
 * OSINTFields - Extended input fields for multi-engine OSINT searches.
 * Provides inputs for person info, network/infra, and security research.
 */
export default function OSINTFields({
  fullName,
  username,
  email,
  company,
  phone,
  location,
  jobTitle,
  ipAddress,
  technology,
  productName,
  cveId,
  port,
  onFullNameChange,
  onUsernameChange,
  onEmailChange,
  onCompanyChange,
  onPhoneChange,
  onLocationChange,
  onJobTitleChange,
  onIpAddressChange,
  onTechnologyChange,
  onProductNameChange,
  onCveIdChange,
  onPortChange,
  highlightedFields = [],
  isDark = false,
}: OSINTFieldsProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  // Validation states - validate on blur or when value changes
  const validationState = useMemo(() => {
    const validate = (field: string, value: string): 'valid' | 'invalid' | 'empty' => {
      if (!value.trim()) return 'empty';
      const validator = VALIDATION_PATTERNS[field];
      if (!validator) return 'valid'; // No validation rule = always valid
      return validator.pattern.test(value) ? 'valid' : 'invalid';
    };

    return {
      email: validate('email', email),
      phone: validate('phone', phone),
      ipAddress: validate('ipAddress', ipAddress),
      port: validate('port', port),
      cveId: validate('cveId', cveId),
      username: validate('username', username),
    };
  }, [email, phone, ipAddress, port, cveId, username]);

  const theme = {
    containerBg: isDark ? '#1e1b4b' : '#faf5ff',
    containerBorder: isDark ? '#5b21b6' : '#e9d5ff',
    inputBg: isDark ? '#0f172a' : 'white',
    inputBorder: isDark ? '#475569' : '#d1d5db',
    inputHighlightBg: isDark ? '#312e81' : '#faf5ff',
    inputHighlightBorder: '#8b5cf6',
    inputErrorBorder: '#ef4444',
    inputErrorBg: isDark ? '#450a0a' : '#fef2f2',
    inputValidBorder: '#22c55e',
    text: isDark ? '#f1f5f9' : '#374151',
    textHighlight: isDark ? '#c4b5fd' : '#7c3aed',
    textMuted: isDark ? '#94a3b8' : '#9ca3af',
    textError: '#ef4444',
    textSuccess: '#22c55e',
    titleColor: isDark ? '#c4b5fd' : '#6d28d9',
    starColor: '#8b5cf6',
    inputText: isDark ? '#f1f5f9' : '#374151',
    advancedBg: isDark ? '#1e293b' : '#f5f3ff',
    advancedBorder: isDark ? '#334155' : '#ddd6fe',
    sectionTitle: isDark ? '#a5b4fc' : '#4f46e5',
  };

  // Enhanced input style with validation state
  const inputStyleWithValidation = (
    isHighlighted: boolean, 
    validState?: 'valid' | 'invalid' | 'empty'
  ): React.CSSProperties => {
    let borderColor = isHighlighted ? theme.inputHighlightBorder : theme.inputBorder;
    let bgColor = isHighlighted ? theme.inputHighlightBg : theme.inputBg;
    
    if (validState === 'invalid') {
      borderColor = theme.inputErrorBorder;
      bgColor = theme.inputErrorBg;
    } else if (validState === 'valid') {
      borderColor = theme.inputValidBorder;
    }

    return {
      width: '100%',
      padding: '10px 14px',
      fontSize: '14px',
      borderRadius: '8px',
      border: `2px solid ${borderColor}`,
      outline: 'none',
      boxSizing: 'border-box',
      backgroundColor: bgColor,
      color: theme.inputText,
      transition: 'all 0.15s ease',
    };
  };

  const inputStyle = (isHighlighted: boolean): React.CSSProperties => ({
    width: '100%',
    padding: '10px 14px',
    fontSize: '14px',
    borderRadius: '8px',
    border: isHighlighted ? `2px solid ${theme.inputHighlightBorder}` : `1px solid ${theme.inputBorder}`,
    outline: 'none',
    boxSizing: 'border-box',
    backgroundColor: isHighlighted ? theme.inputHighlightBg : theme.inputBg,
    color: theme.inputText,
    transition: 'all 0.15s ease',
  });

  const labelStyle = (isHighlighted: boolean): React.CSSProperties => ({
    display: 'block',
    marginBottom: '6px',
    fontSize: '13px',
    fontWeight: 500,
    color: isHighlighted ? theme.textHighlight : theme.text,
  });

  // Helper to render validation hint below input
  const ValidationHint = ({ fieldKey, state }: { fieldKey: string; state: 'valid' | 'invalid' | 'empty' }) => {
    const validator = VALIDATION_PATTERNS[fieldKey];
    if (!validator || state === 'empty') return null;
    
    if (state === 'invalid') {
      return (
        <div style={{ 
          fontSize: '11px', 
          color: theme.textError, 
          marginTop: '4px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <span>⚠️</span> {validator.hint}
        </div>
      );
    }
    return (
      <div style={{ 
        fontSize: '11px', 
        color: theme.textSuccess, 
        marginTop: '4px',
        display: 'flex',
        alignItems: 'center',
        gap: '4px'
      }}>
        <span>✓</span> Valid format
      </div>
    );
  };

  // Check if any advanced field is highlighted (so we auto-expand)
  const advancedFields: OSINTFieldType[] = ['phone', 'location', 'jobTitle', 'ipAddress', 'technology', 'productName', 'cveId', 'port'];
  const hasHighlightedAdvanced = highlightedFields.some(f => advancedFields.includes(f));

  return (
    <div
      style={{
        backgroundColor: theme.containerBg,
        borderRadius: '10px',
        padding: '16px 20px',
        border: `1px solid ${theme.containerBorder}`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '14px',
        }}
      >
        <span style={{ fontSize: '16px' }}>🔍</span>
        <span
          style={{
            fontWeight: 600,
            fontSize: '14px',
            color: theme.titleColor,
          }}
        >
          OSINT Fields
        </span>
        <span
          style={{
            fontSize: '12px',
            color: theme.textMuted,
          }}
        >
          (for multi-engine searches)
        </span>
      </div>

      {/* Basic Fields Section */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '14px',
        }}
      >
        {/* Full Name */}
        <div>
          <label style={labelStyle(highlightedFields.includes('fullName'))}>
            Full Name
            {highlightedFields.includes('fullName') && (
              <span style={{ marginLeft: '6px', fontSize: '10px', color: theme.starColor }}>
                ★ used
              </span>
            )}
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => onFullNameChange(e.target.value)}
            placeholder="e.g. John Doe"
            style={inputStyle(highlightedFields.includes('fullName'))}
          />
        </div>

        {/* Username */}
        <div>
          <label style={labelStyle(highlightedFields.includes('username'))}>
            Username / Handle
            {highlightedFields.includes('username') && (
              <span style={{ marginLeft: '6px', fontSize: '10px', color: theme.starColor }}>
                ★ used
              </span>
            )}
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => onUsernameChange(e.target.value)}
            placeholder="e.g. johndoe_123"
            style={inputStyleWithValidation(highlightedFields.includes('username'), validationState.username)}
          />
          <ValidationHint fieldKey="username" state={validationState.username} />
        </div>

        {/* Email */}
        <div>
          <label style={labelStyle(highlightedFields.includes('email'))}>
            Email
            {highlightedFields.includes('email') && (
              <span style={{ marginLeft: '6px', fontSize: '10px', color: theme.starColor }}>
                ★ used
              </span>
            )}
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder="e.g. john@example.com"
            style={inputStyleWithValidation(highlightedFields.includes('email'), validationState.email)}
          />
          <ValidationHint fieldKey="email" state={validationState.email} />
        </div>

        {/* Company */}
        <div>
          <label style={labelStyle(highlightedFields.includes('company'))}>
            Company / Organization
            {highlightedFields.includes('company') && (
              <span style={{ marginLeft: '6px', fontSize: '10px', color: theme.starColor }}>
                ★ used
              </span>
            )}
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => onCompanyChange(e.target.value)}
            placeholder="e.g. Acme Corp"
            style={inputStyle(highlightedFields.includes('company'))}
          />
        </div>
      </div>

      {/* Advanced Fields Toggle */}
      <button
        onClick={() => setShowAdvanced(!showAdvanced)}
        style={{
          marginTop: '16px',
          padding: '8px 16px',
          backgroundColor: 'transparent',
          border: `1px solid ${theme.advancedBorder}`,
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '13px',
          color: theme.sectionTitle,
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        {showAdvanced || hasHighlightedAdvanced ? '▼' : '▶'} Advanced Fields
        {hasHighlightedAdvanced && (
          <span style={{ fontSize: '10px', color: theme.starColor }}>★ some used by preset</span>
        )}
      </button>

      {/* Advanced Fields Section */}
      {(showAdvanced || hasHighlightedAdvanced) && (
        <div
          style={{
            marginTop: '14px',
            padding: '14px',
            backgroundColor: theme.advancedBg,
            borderRadius: '8px',
            border: `1px solid ${theme.advancedBorder}`,
          }}
        >
          {/* People & Contact Row */}
          <div style={{ marginBottom: '12px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: theme.sectionTitle, marginBottom: '10px', display: 'block' }}>
              👤 People & Contact
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}>
              {/* Phone */}
              <div>
                <label style={labelStyle(highlightedFields.includes('phone'))}>
                  Phone
                  {highlightedFields.includes('phone') && (
                    <span style={{ marginLeft: '6px', fontSize: '10px', color: theme.starColor }}>★</span>
                  )}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => onPhoneChange(e.target.value)}
                  placeholder="+1 555-123-4567"
                  style={inputStyleWithValidation(highlightedFields.includes('phone'), validationState.phone)}
                />
                <ValidationHint fieldKey="phone" state={validationState.phone} />
              </div>

              {/* Location */}
              <div>
                <label style={labelStyle(highlightedFields.includes('location'))}>
                  Location / Country
                  {highlightedFields.includes('location') && (
                    <span style={{ marginLeft: '6px', fontSize: '10px', color: theme.starColor }}>★</span>
                  )}
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => onLocationChange(e.target.value)}
                  placeholder="US, UK, Germany, CA..."
                  style={inputStyle(highlightedFields.includes('location'))}
                />
              </div>

              {/* Job Title */}
              <div>
                <label style={labelStyle(highlightedFields.includes('jobTitle'))}>
                  Job Title
                  {highlightedFields.includes('jobTitle') && (
                    <span style={{ marginLeft: '6px', fontSize: '10px', color: theme.starColor }}>★</span>
                  )}
                </label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => onJobTitleChange(e.target.value)}
                  placeholder="Software Engineer"
                  style={inputStyle(highlightedFields.includes('jobTitle'))}
                />
              </div>
            </div>
          </div>

          {/* Network & Infrastructure Row */}
          <div style={{ marginBottom: '12px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: theme.sectionTitle, marginBottom: '10px', display: 'block' }}>
              🌐 Network & Infrastructure
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}>
              {/* IP Address */}
              <div>
                <label style={labelStyle(highlightedFields.includes('ipAddress'))}>
                  IP Address
                  {highlightedFields.includes('ipAddress') && (
                    <span style={{ marginLeft: '6px', fontSize: '10px', color: theme.starColor }}>★</span>
                  )}
                </label>
                <input
                  type="text"
                  value={ipAddress}
                  onChange={(e) => onIpAddressChange(e.target.value)}
                  placeholder="192.168.1.1 or 2001:db8::1"
                  style={inputStyleWithValidation(highlightedFields.includes('ipAddress'), validationState.ipAddress)}
                />
                <ValidationHint fieldKey="ipAddress" state={validationState.ipAddress} />
              </div>

              {/* Port */}
              <div>
                <label style={labelStyle(highlightedFields.includes('port'))}>
                  Port
                  {highlightedFields.includes('port') && (
                    <span style={{ marginLeft: '6px', fontSize: '10px', color: theme.starColor }}>★</span>
                  )}
                </label>
                <input
                  type="text"
                  value={port}
                  onChange={(e) => onPortChange(e.target.value)}
                  placeholder="443, 80, 22"
                  style={inputStyleWithValidation(highlightedFields.includes('port'), validationState.port)}
                />
                <ValidationHint fieldKey="port" state={validationState.port} />
              </div>

              {/* Technology */}
              <div>
                <label style={labelStyle(highlightedFields.includes('technology'))}>
                  Technology
                  {highlightedFields.includes('technology') && (
                    <span style={{ marginLeft: '6px', fontSize: '10px', color: theme.starColor }}>★</span>
                  )}
                </label>
                <input
                  type="text"
                  value={technology}
                  onChange={(e) => onTechnologyChange(e.target.value)}
                  placeholder="Apache, nginx, WordPress"
                  style={inputStyle(highlightedFields.includes('technology'))}
                />
              </div>
            </div>
          </div>

          {/* Security Research Row */}
          <div>
            <span style={{ fontSize: '12px', fontWeight: 600, color: theme.sectionTitle, marginBottom: '10px', display: 'block' }}>
              🔒 Security Research
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}>
              {/* Product Name */}
              <div>
                <label style={labelStyle(highlightedFields.includes('productName'))}>
                  Product Name
                  {highlightedFields.includes('productName') && (
                    <span style={{ marginLeft: '6px', fontSize: '10px', color: theme.starColor }}>★</span>
                  )}
                </label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => onProductNameChange(e.target.value)}
                  placeholder="Exchange, Confluence, Jenkins"
                  style={inputStyle(highlightedFields.includes('productName'))}
                />
              </div>

              {/* CVE ID */}
              <div>
                <label style={labelStyle(highlightedFields.includes('cveId'))}>
                  CVE ID
                  {highlightedFields.includes('cveId') && (
                    <span style={{ marginLeft: '6px', fontSize: '10px', color: theme.starColor }}>★</span>
                  )}
                </label>
                <input
                  type="text"
                  value={cveId}
                  onChange={(e) => onCveIdChange(e.target.value.toUpperCase())}
                  placeholder="CVE-2021-44228"
                  style={inputStyleWithValidation(highlightedFields.includes('cveId'), validationState.cveId)}
                />
                <ValidationHint fieldKey="cveId" state={validationState.cveId} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
