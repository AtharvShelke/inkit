interface ProductHeroCutoutProps {
  productId: string;
  productName: string;
}

/**
 * Static lit-slab architectural visual for the product hero (Phase 1).
 * Uses thin, crisp-edged slabs lit from the upper left and a grounded contact shadow.
 */
export function ProductHeroCutout({ productId, productName }: ProductHeroCutoutProps) {
  const isSapBlox = productId === 'sapblox';

  return (
    <div
      className="hero-cutout relative z-[2] mx-auto w-full max-w-[540px] select-none"
      aria-label={`${productName} architectural overview`}
    >
      <div className="relative">
        {isSapBlox ? (
          <svg
            viewBox="0 0 540 340"
            className="w-full h-auto drop-shadow-[0_28px_36px_rgba(0,0,0,0.75)]"
            role="img"
            aria-label="SAPBlox connector architecture linking SAP S/4HANA, SAP BTP Integration Suite, and cryptographic ledger consensus"
          >
            <defs>
              <linearGradient id="sapbloxKeyLight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(244, 247, 250, 0.16)" />
                <stop offset="55%" stopColor="rgba(16, 36, 50, 0.94)" />
                <stop offset="100%" stopColor="rgba(8, 20, 38, 0.98)" />
              </linearGradient>
              <linearGradient id="sapbloxPlane" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#142D38" />
                <stop offset="100%" stopColor="#081426" />
              </linearGradient>
            </defs>

            {/* Top slab: SAP S/4HANA */}
            <polygon
              points="90,54 450,54 476,102 64,102"
              fill="url(#sapbloxPlane)"
              stroke="rgba(148, 190, 205, 0.28)"
              strokeWidth="1"
            />
            <line
              x1="90"
              y1="54"
              x2="450"
              y2="54"
              stroke="rgba(244, 247, 250, 0.35)"
              strokeWidth="1"
            />
            <text
              x="270"
              y="84"
              textAnchor="middle"
              fill="#F4F7FA"
              fontSize="14"
              fontWeight="600"
              fontFamily="var(--font-display), sans-serif"
            >
              SAP S/4HANA and SAP ECC 6.0
            </text>

            {/* Vertical cryptographic verification bus */}
            <line
              x1="200"
              y1="102"
              x2="200"
              y2="146"
              stroke="rgba(34, 169, 162, 0.65)"
              strokeWidth="1.5"
            />
            <line
              x1="340"
              y1="102"
              x2="340"
              y2="146"
              stroke="rgba(34, 169, 162, 0.65)"
              strokeWidth="1.5"
            />

            {/* Core slab: SAPBlox BTP Connector */}
            <rect
              x="76"
              y="146"
              width="388"
              height="76"
              fill="url(#sapbloxKeyLight)"
              stroke="rgba(45, 205, 193, 0.45)"
              strokeWidth="1"
            />
            <line
              x1="76"
              y1="146"
              x2="464"
              y2="146"
              stroke="rgba(244, 247, 250, 0.45)"
              strokeWidth="1"
            />
            <text
              x="270"
              y="179"
              textAnchor="middle"
              fill="#F4F7FA"
              fontSize="16"
              fontWeight="700"
              fontFamily="var(--font-display), sans-serif"
            >
              SAPBlox BTP Connector
            </text>
            <text
              x="270"
              y="203"
              textAnchor="middle"
              fill="#8797AA"
              fontSize="12"
              fontFamily="var(--font-mono), monospace"
            >
              SHA-256 Hashing and HSM Signing
            </text>

            {/* Consensus connectors */}
            <line
              x1="150"
              y1="222"
              x2="150"
              y2="264"
              stroke="rgba(148, 190, 205, 0.35)"
              strokeWidth="1"
            />
            <line
              x1="270"
              y1="222"
              x2="270"
              y2="264"
              stroke="rgba(34, 169, 162, 0.75)"
              strokeWidth="1.5"
            />
            <line
              x1="390"
              y1="222"
              x2="390"
              y2="264"
              stroke="rgba(148, 190, 205, 0.35)"
              strokeWidth="1"
            />

            {/* Ledger slab */}
            <polygon
              points="64,264 476,264 446,312 94,312"
              fill="#081426"
              stroke="rgba(148, 190, 205, 0.24)"
              strokeWidth="1"
            />
            <line
              x1="64"
              y1="264"
              x2="476"
              y2="264"
              stroke="rgba(244, 247, 250, 0.2)"
              strokeWidth="1"
            />
            <text
              x="150"
              y="293"
              textAnchor="middle"
              fill="#CBD5E1"
              fontSize="12"
              fontFamily="var(--font-mono), monospace"
            >
              Hyperledger
            </text>
            <text
              x="270"
              y="293"
              textAnchor="middle"
              fill="#65DCD0"
              fontSize="12"
              fontFamily="var(--font-mono), monospace"
            >
              Ethereum
            </text>
            <text
              x="390"
              y="293"
              textAnchor="middle"
              fill="#CBD5E1"
              fontSize="12"
              fontFamily="var(--font-mono), monospace"
            >
              Corda
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 540 340"
            className="w-full h-auto drop-shadow-[0_28px_36px_rgba(0,0,0,0.75)]"
            role="img"
            aria-label="ChatInk two-way orchestration connecting SAP SuccessFactors, SAP BTP event mesh, and candidate SMS"
          >
            <defs>
              <linearGradient id="chatinkKeyLight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(244, 247, 250, 0.16)" />
                <stop offset="55%" stopColor="rgba(16, 36, 50, 0.94)" />
                <stop offset="100%" stopColor="rgba(8, 20, 38, 0.98)" />
              </linearGradient>
            </defs>

            {/* SuccessFactors Slab */}
            <rect
              x="88"
              y="52"
              width="364"
              height="62"
              fill="#081426"
              stroke="rgba(148, 190, 205, 0.28)"
              strokeWidth="1"
            />
            <line
              x1="88"
              y1="52"
              x2="452"
              y2="52"
              stroke="rgba(244, 247, 250, 0.35)"
              strokeWidth="1"
            />
            <text
              x="270"
              y="81"
              textAnchor="middle"
              fill="#F4F7FA"
              fontSize="14"
              fontWeight="600"
              fontFamily="var(--font-display), sans-serif"
            >
              SAP SuccessFactors RCM and Onboarding
            </text>
            <text
              x="270"
              y="101"
              textAnchor="middle"
              fill="#8797AA"
              fontSize="12"
              fontFamily="var(--font-mono), monospace"
            >
              OAuth 2.0 and RBAC Enforced
            </text>

            {/* Bi-directional event lines */}
            <line
              x1="210"
              y1="114"
              x2="210"
              y2="148"
              stroke="rgba(34, 169, 162, 0.65)"
              strokeWidth="1.5"
            />
            <line
              x1="330"
              y1="114"
              x2="330"
              y2="148"
              stroke="rgba(34, 169, 162, 0.65)"
              strokeWidth="1.5"
            />

            {/* ChatInk BTP Orchestration Slab */}
            <rect
              x="64"
              y="148"
              width="412"
              height="76"
              fill="url(#chatinkKeyLight)"
              stroke="rgba(45, 205, 193, 0.45)"
              strokeWidth="1"
            />
            <line
              x1="64"
              y1="148"
              x2="476"
              y2="148"
              stroke="rgba(244, 247, 250, 0.45)"
              strokeWidth="1"
            />
            <text
              x="270"
              y="181"
              textAnchor="middle"
              fill="#F4F7FA"
              fontSize="16"
              fontWeight="700"
              fontFamily="var(--font-display), sans-serif"
            >
              ChatInk Orchestration Engine
            </text>
            <text
              x="270"
              y="205"
              textAnchor="middle"
              fill="#8797AA"
              fontSize="12"
              fontFamily="var(--font-mono), monospace"
            >
              SAP BTP Cloud Foundry and Kyma
            </text>

            {/* Routing line */}
            <line
              x1="270"
              y1="224"
              x2="270"
              y2="258"
              stroke="rgba(34, 169, 162, 0.75)"
              strokeWidth="1.5"
            />

            {/* Candidate SMS Slab */}
            <rect
              x="108"
              y="258"
              width="324"
              height="54"
              fill="#081426"
              stroke="rgba(148, 190, 205, 0.24)"
              strokeWidth="1"
            />
            <line
              x1="108"
              y1="258"
              x2="432"
              y2="258"
              stroke="rgba(244, 247, 250, 0.2)"
              strokeWidth="1"
            />
            <text
              x="270"
              y="289"
              textAnchor="middle"
              fill="#65DCD0"
              fontSize="13"
              fontFamily="var(--font-mono), monospace"
            >
              Two-Way Candidate SMS across 180+ Countries
            </text>
          </svg>
        )}
      </div>

      {/* Grounded contact shadow directly under the product visual */}
      <div
        aria-hidden="true"
        className="mx-auto mt-2 h-6 w-3/4"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0) 72%)',
        }}
      />
    </div>
  );
}
