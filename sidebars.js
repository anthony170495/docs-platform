// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Workflow',
      collapsed: false,
      items: [
        'workflow/step-1-sign-in',
        'workflow/step-2-billing-address',
        'workflow/step-3-add-fund',
        {
          type: 'category',
          label: 'Step 4: Request Ad Account',
          link: {type: 'doc', id: 'workflow/step-4-request-ad-account/index'},
          items: [
            'workflow/step-4-request-ad-account/meta-ads',
            'workflow/step-4-request-ad-account/google-ads',
            'workflow/step-4-request-ad-account/tiktok-ads',
          ],
        },
        'workflow/step-5-topup-topdown',
      ],
    },
    {
      type: 'category',
      label: 'Features',
      collapsed: false,
      items: [
        'features/share-accounts',
        'features/ad-account-details',
        'features/transaction-history',
        'features/billing-invoices',
      ],
    },
    'faq',
  ],
};

export default sidebars;
