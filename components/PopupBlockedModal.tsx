'use client';

import React from 'react';

interface PopupBlockedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTryAgain: () => void;
  onCopyUrls: () => void;
  urlCount: number;
  isDark?: boolean;
}

/**
 * PopupBlockedModal - Shows instructions when browser blocks popups.
 * Guides users to allow popups and offers fallback options.
 */
export default function PopupBlockedModal({
  isOpen,
  onClose,
  onTryAgain,
  onCopyUrls,
  urlCount,
  isDark = false,
}: PopupBlockedModalProps) {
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
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>🚫</div>
          <h2
            style={{
              margin: 0,
              fontSize: '22px',
              fontWeight: 700,
              color: theme.text,
            }}
          >
            Pop-ups Blocked
          </h2>
          <p
            style={{
              margin: '8px 0 0 0',
              fontSize: '14px',
              color: theme.textMuted,
            }}
          >
            Your browser blocked {urlCount} tab{urlCount !== 1 ? 's' : ''} from opening.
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
            📋 To allow pop-ups:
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
                Look for the <strong>popup blocked icon</strong> in your browser&apos;s address bar
                (usually a small window icon with an X, near the top-right)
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
                Click it and select <strong>&quot;Always allow pop-ups from this site&quot;</strong>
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
                Click <strong>&quot;Try Again&quot;</strong> below to open all tabs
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
            <strong>💡 Tip:</strong> In Chrome/Edge, the icon looks like{' '}
            <code
              style={{
                backgroundColor: isDark ? '#334155' : '#e5e7eb',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '11px',
              }}
            >
              🪟✕
            </code>
            . In Firefox, look for a yellow bar at the top of the page.
          </div>

          {/* Alternative: Site Settings */}
          <div
            style={{
              marginTop: '12px',
              padding: '12px',
              backgroundColor: isDark ? '#1e3a5f' : '#eff6ff',
              borderRadius: '6px',
              border: `1px solid ${isDark ? '#3b82f6' : '#bfdbfe'}`,
            }}
          >
            <div
              style={{
                fontSize: '12px',
                fontWeight: 600,
                color: theme.text,
                marginBottom: '8px',
              }}
            >
              🔧 Alternative: Enable via Site Settings
            </div>
            <div style={{ fontSize: '12px', color: theme.textMuted, lineHeight: 1.6 }}>
              <strong>If the icon doesn&apos;t appear:</strong>
              <ol style={{ margin: '6px 0 0 0', paddingLeft: '18px' }}>
                <li>Click the <strong>lock/info icon</strong> (🔒 or ⓘ) in the address bar</li>
                <li>Click <strong>&quot;Site settings&quot;</strong></li>
                <li>Find <strong>&quot;Pop-ups and redirects&quot;</strong></li>
                <li>Change from &quot;Block&quot; to <strong>&quot;Allow&quot;</strong></li>
                <li>Come back and click <strong>&quot;Try Again&quot;</strong></li>
              </ol>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button
            onClick={onTryAgain}
            style={{
              flex: 1,
              padding: '12px 20px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: theme.accentBlue,
              color: 'white',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              minWidth: '140px',
            }}
          >
            🔄 Try Again
          </button>

          <button
            onClick={onCopyUrls}
            style={{
              flex: 1,
              padding: '12px 20px',
              borderRadius: '8px',
              border: `2px solid ${theme.accentGreen}`,
              backgroundColor: 'transparent',
              color: theme.accentGreen,
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              minWidth: '140px',
            }}
          >
            📋 Copy All URLs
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
          Alternatively, copy all URLs to your clipboard and paste them manually.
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
