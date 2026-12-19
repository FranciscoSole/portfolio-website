import { ServerDiagram } from '../diagram/ServerDiagram';

export function PortfolioSkeleton() {
  return (
    <div className="portfolio-skeleton" aria-hidden="true">
      <div className="intro">
        <div className="wrap hero">
          <div className="bio">
            <div className="eyebrow"><span className="placeholder" /></div>
            <div className="placeholder placeholder-name" />
            <div className="summary placeholder-lines">
              <span className="placeholder" />
              <span className="placeholder" />
              <span className="placeholder" />
            </div>
            <div className="location"><span className="placeholder" /></div>
            <div className="hero-actions">
              <span className="placeholder" />
              <span className="placeholder" />
            </div>
          </div>
          <ServerDiagram layers={[]} label="" />
        </div>
      </div>
      <div className="chapter">
        <div className="wrap">
          <div className="chapter-title"><span className="placeholder" /></div>
          <div className="placeholder-lines">
            <span className="placeholder" />
            <span className="placeholder" />
          </div>
        </div>
      </div>
    </div>
  );
}
