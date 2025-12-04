'use client';

import React, { useState } from 'react';

interface PopupBlockedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProceed: () => void;
  onCopyUrls: () => void;
  urlCount: number;
  isDark?: boolean;
  onDontShowAgain?: () => void;
}

/**
 * PopupBlockedModal - Shows reminder to allow popups before opening multiple tabs.
 * Guides users to allow popups and offers a Proceed button to continue.
 */
export default function PopupBlockedModal({
  isOpen,
  onClose,
  onProceed,
  onCopyUrls,
  urlCount,
  isDark = false,
  onDontShowAgain,
}: PopupBlockedModalProps) {
  const [dontShowAgain, setDontShowAgain] = useState(false);

  if (!isOpen) return null;

  const theme = {
    overlayBg: 'rgba(0, 0, 0, 0.6)',
    modalBg: isDark ? '#1e293b' : 'white',
    modalBorder: isDark ? '#334155' : '#e5e7eb',
    text: isDark ? '#f1f5f9' : '#1f2937',
    textMuted: isDark ? '#94a3b8' : '#6b7280',
    codeBg: isDark ? '#0f172a' : '#f3f4f6',
    codeText: isDark ? '#e2e8f0' : '#374151',
    accentBlue: '#3b82f6',
    accentGreen: '#10b981',
    warningBg: isDark ? '#422006' : '#fef3c7',
    warningBorder: isDark ? '#b45309' : '#f59e0b',
    warningText: isDark ? '#fcd34d' : '#92400e',
    stepBg: isDark ? '#0f172a' : '#f9fafb',
    stepBorder: isDark ? '#334155' : '#e5e7eb',
  };

  const handleProceed = () => {
    if (dontShowAgain && onDontShowAgain) {
      onDontShowAgain();
    }
    onProceed();
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: theme.overlayBg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '20px',
      }}
      onClick={onClose}
    >
      {/* Arrow pointing to top-right */}
      <div
        style={{
          position: 'fixed',
          top: '20px',
          right: '80px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          animation: 'bounce 1s infinite',
        }}
      >
        <div
          style={{
            backgroundColor: theme.warningBg,
            border: `2px solid ${theme.warningBorder}`,
            borderRadius: '8px',
            padding: '8px 12px',
            fontSize: '13px',
            fontWeight: 600,
            color: theme.warningText,
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        >
          🔒 Look for the popup blocked icon here!
        </div>
        <div
          style={{
            width: 0,
            height: 0,
            borderLeft: '12px solid transparent',
            borderRight: '12px solid transparent',
            borderBottom: `12px solid ${theme.warningBorder}`,
            transform: 'rotate(180deg)',
            marginTop: '-2px',
          }}
        />
        <div
          style={{
            fontSize: '32px',
            marginTop: '4px',
            animation: 'pulse 1.5s infinite',
          }}
        >
          ↗️
        </div>
      </div>

      {/* Modal */}
      <div
        style={{
          backgroundColor: theme.modalBg,
          borderRadius: '16px',
          border: `1px solid ${theme.modalBorder}`,
          padding: '28px',
          maxWidth: '520px',
          width: '100%',
          boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: `1px solid ${theme.modalBorder}`,
            backgroundColor: theme.modalBg,
            color: theme.textMuted,
            cursor: 'pointer',
            fontSize: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          aria-label="Close modal"
        >
          ×
        </button>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>⚠️</div>
          <h2
            style={{
              margin: 0,
              fontSize: '22px',
              fontWeight: 700,
              color: theme.text,
            }}
          >
            Allow Pop-ups to Continue
          </h2>
          <p
            style={{
              margin: '8px 0 0 0',
              fontSize: '14px',
              color: theme.textMuted,
            }}
          >
            You&apos;re about to open {urlCount} tab{urlCount !== 1 ? 's' : ''}. Please allow pop-ups first.
          </p>
        </div>

        {/* Instructions */}
        <div
          style={{
            backgroundColor: theme.stepBg,
            borderRadius: '10px',
            border: `1px solid ${theme.stepBorder}`,
            padding: '16px',
            marginBottom: '20px',
          }}
        >
          <div
            style={{
              fontSize: '13px',
              fontWeight: 600,
              color: theme.text,
              marginBottom: '12px',
            }}
          >
            📋 Before proceeding, allow pop-ups for this site:
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {/* Step 1 */}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: theme.accentBlue,
                  color: 'white',
                  fontSize: '12px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                1
              </div>
              <div style={{ fontSize: '13px', color: theme.text, lineHeight: 1.5 }}>
                Click the <strong>lock/info icon</strong> (🔒 or ⓘ) in your browser&apos;s address bar
              </div>
            </div>

            {/* Step 2 */}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: theme.accentBlue,
                  color: 'white',
                  fontSize: '12px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                2
              </div>
              <div style={{ fontSize: '13px', color: theme.text, lineHeight: 1.5 }}>
                Click <strong>&quot;Site settings&quot;</strong> or <strong>&quot;Permissions&quot;</strong>
              </div>
            </div>

            {/* Step 3 */}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: theme.accentBlue,
                  color: 'white',
                  fontSize: '12px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                3
              </div>
              <div style={{ fontSize: '13px', color: theme.text, lineHeight: 1.5 }}>
                Set <strong>&quot;Pop-ups and redirects&quot;</strong> to <strong>&quot;Allow&quot;</strong>
              </div>
            </div>

            {/* Step 4 */}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: theme.accentGreen,
                  color: 'white',
                  fontSize: '12px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                4
              </div>
              <div style={{ fontSize: '13px', color: theme.text, lineHeight: 1.5 }}>
                Click <strong>&quot;Proceed&quot;</strong> below to open all tabs
              </div>
            </div>
          </div>

          {/* Browser-specific tips */}
          <div
            style={{
              marginTop: '14px',
              padding: '10px 12px',
              backgroundColor: theme.codeBg,
              borderRadius: '6px',
              fontSize: '12px',
              color: theme.textMuted,
            }}
          >
            <strong>💡 Quick tip:</strong> If tabs still don&apos;t open, look for a{' '}
            <code
              style={{
                backgroundColor: isDark ? '#334155' : '#e5e7eb',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '11px',
              }}
            >
              🪟✕
            </code>{' '}
            icon in the address bar after clicking Proceed, then click it to allow pop-ups.
          </div>
        </div>

        {/* Don't show again checkbox */}
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '16px',
            cursor: 'pointer',
            fontSize: '13px',
            color: theme.textMuted,
          }}
        >
          <input
            type="checkbox"
            checked={dontShowAgain}
            onChange={(e) => setDontShowAgain(e.target.checked)}
            style={{
              width: '16px',
              height: '16px',
              cursor: 'pointer',
            }}
          />
          Don&apos;t show this reminder again
        </label>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button
            onClick={handleProceed}
            style={{
              flex: 2,
              padding: '14px 24px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: theme.accentGreen,
              color: 'white',
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
              minWidth: '160px',
            }}
          >
            ✓ Proceed ({urlCount} tab{urlCount !== 1 ? 's' : ''})
          </button>

          <button
            onClick={onCopyUrls}
            style={{
              flex: 1,
              padding: '14px 20px',
              borderRadius: '8px',
              border: `2px solid ${theme.modalBorder}`,
              backgroundColor: 'transparent',
              color: theme.text,
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              minWidth: '120px',
            }}
          >
            📋 Copy URLs
          </button>
        </div>

        <p
          style={{
            margin: '16px 0 0 0',
            fontSize: '12px',
            color: theme.textMuted,
            textAlign: 'center',
          }}
        >
          Or copy all URLs to your clipboard and paste them manually in new tabs.
        </p>
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
}
