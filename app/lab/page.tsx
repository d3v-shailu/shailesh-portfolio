import type { Metadata } from "next";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import MLDemo from "@/components/ml-demo";
import {
  ROCChart,
  CalibrationChart,
  ScoreDistChart,
  CostChart,
  GaussianChart,
  FeatureImportance,
} from "@/components/charts";

export const metadata: Metadata = {
  title: "Data Lab",
  description:
    "Interactive visual lab — ROC curve (AUC 0.9782), calibration (Brier 0.0473), score distributions, cost-based thresholds and the mathematics underneath. Honest reconstructions from real project metrics.",
};

function ChartCard({
  title,
  caption,
  children,
  delay = 0,
}: {
  title: string;
  caption: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="glass glow-hover h-full rounded-2xl p-6">
        <h3 className="font-mono text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
          {title}
        </h3>
        <div className="mt-4 text-slate-700 dark:text-slate-200">{children}</div>
        <p className="txt-dim mt-4 text-xs leading-relaxed">{caption}</p>
      </div>
    </Reveal>
  );
}

const quantCards = [
  {
    title: "J.P. Morgan — Quantitative Research",
    text: "Forage job simulation (Nov 2025): quantitative research workflow on real task structure.",
  },
  {
    title: "Quantium — Software Engineering",
    text: "Forage job simulation (Nov 2025): data-driven engineering on a quant-team codebase.",
  },
  {
    title: "BSc Mathematics — 2 years",
    text: "Satish Chandra College, Ballia (2024–2026): the statistics and calculus under every model I ship.",
  },
  {
    title: "Calibration & cost thresholds",
    text: "Isotonic calibration (Brier 0.0473) and 5:1 cost-based operating points — probabilities you can act on.",
  },
];

export default function LabPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-x">
          <SectionHeading
            kicker="the data lab"
            title="Numbers, drawn honestly."
            desc="Every chart here is a reconstruction drawn from metrics my projects actually reported — ROC-AUC 0.9782, average precision 0.8930, Brier 0.0473, a 5:1 cost-based threshold. Nothing is invented; shapes are illustrations, numbers are real."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <ChartCard
              title="ROC — Exoplanet Finder"
              caption="Receiver operating characteristic for the Kepler TCE classifier. The curve hugs the top-left corner because the reported test AUC is 0.9782 — drawn parametrically from that single real number."
            >
              <ROCChart />
            </ChartCard>

            <ChartCard
              title="Score separation"
              caption="Why the AUC is that high: candidate and false-positive score distributions barely overlap. Shaded reconstruction — the separation story, not raw data."
              delay={0.08}
            >
              <ScoreDistChart />
            </ChartCard>

            <ChartCard
              title="Probability calibration"
              caption="Reliability diagram: predicted probability vs observed frequency, anchored by the reported Brier score of 0.0473 with isotonic calibration."
              delay={0.16}
            >
              <CalibrationChart />
            </ChartCard>

            <ChartCard
              title="Cost-based threshold"
              caption="Missing a real planet costs 5× a false alarm — so the operating point moves off 0.5. This is the shape of that trade-off."
              delay={0.24}
            >
              <CostChart />
            </ChartCard>

            <ChartCard
              title="What the model looks at"
              caption="SHAP-style relative feature ranking (illustrative order, real feature family): physics-informed Kepler features, leakage-blocked AutoVetter columns excluded."
              delay={0.32}
            >
              <FeatureImportance />
            </ChartCard>

            <ChartCard
              title="The mathematics underneath"
              caption="The normal distribution — σ bands, z-scores, densities. Two years of BSc Mathematics before every model; quant work is applied statistics, not vibes."
              delay={0.4}
            >
              <GaussianChart />
            </ChartCard>
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container-x">
          <SectionHeading
            kicker="quant foundations"
            title="Where the quant instinct comes from."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quantCards.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.07}>
                <div className="glass glow-hover h-full rounded-2xl p-6">
                  <p className="font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">{c.title}</p>
                  <p className="txt-dim mt-2 text-xs leading-relaxed">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container-x">
          <SectionHeading
            kicker="interactive"
            title="Run a probability yourself."
            desc="A small heuristic classifier in your browser — the same mental model as the production pipeline: features in, calibrated probability out."
          />
          <Reveal>
            <MLDemo />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="txt-dim mx-auto mt-8 max-w-3xl text-center font-mono text-[11px] leading-relaxed">
              disclosure — charts are illustrative reconstructions from reported metrics (AUC 0.9782, AP 0.8930,
              Brier 0.0473, 5:1 cost threshold); feature ranking order is illustrative; the demo is a heuristic,
              not the production LightGBM model.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
