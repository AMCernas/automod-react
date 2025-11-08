/**
 * Services section component
 * Follows Single Responsibility Principle - handles only services display
 * Uses custom hook for data fetching (Dependency Inversion)
 */

import { useCarModifications } from '../../../hooks/useCarModifications';
import { Section } from '../../ui/Section';
import { Card } from '../../ui/Card';
import './Services.css';

/**
 * Services section displaying available modifications
 */
export const Services = () => {
  const { modifications, loading, error } = useCarModifications();

  if (loading) {
    return (
      <Section id="services" title="Our Services" subtitle="Premium Car Modifications">
        <div className="services__loading">Loading services...</div>
      </Section>
    );
  }

  if (error) {
    return (
      <Section id="services" title="Our Services" subtitle="Premium Car Modifications">
        <div className="services__error">Error loading services: {error}</div>
      </Section>
    );
  }

  return (
    <Section
      id="services"
      title="Our Services"
      subtitle="Premium Car Modifications for Every Need"
      backgroundColor="light"
    >
      <div className="services__grid">
        {modifications.map(modification => (
          <Card key={modification.id} className="service-card">
            <div className="service-card__icon">{modification.icon}</div>
            <h3 className="service-card__title">{modification.name}</h3>
            <p className="service-card__description">{modification.description}</p>
            <ul className="service-card__features">
              {modification.features.map((feature, index) => (
                <li key={index} className="service-card__feature">
                  {feature}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
};

