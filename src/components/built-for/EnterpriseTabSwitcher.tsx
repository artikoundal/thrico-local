'use client';

/**
 * Pill tab switcher for Internal Employees vs External Customers sections on Enterprise Built For pages.
 */
export default function EnterpriseTabSwitcher({
  activeTab,
  onChange,
  prefix = 'section',
}) {
  return (
    <div className="flywheel-tab-switcher-wrapper">
      <div className="flywheel-tab-switcher" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'internal'}
          className={`flywheel-tab-btn${prefix === 'flywheel' ? ' enterprise-internal-btn' : ''}${activeTab === 'internal' ? ' active' : ''}`}
          onClick={() => onChange('internal')}
        >
          Internal Employees
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'external'}
          className={`flywheel-tab-btn${prefix === 'flywheel' ? ' enterprise-external-btn' : ''}${activeTab === 'external' ? ' active' : ''}`}
          onClick={() => onChange('external')}
        >
          External Customers
        </button>
      </div>
    </div>
  );
}

