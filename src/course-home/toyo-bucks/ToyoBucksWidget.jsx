import React from 'react';
import PropTypes from 'prop-types';
import { Card, Icon, Skeleton, ProgressBar } from '@openedx/paragon';
import { MonetizationOn } from '@openedx/paragon/icons';
import { useIntl } from '@edx/frontend-platform/i18n';

import { useToyoBucksData } from './hooks/useToyoBucksData';
import { formatToyoBucks } from './utils';
import messages from './messages';

import './ToyoBucksWidget.scss';

const ToyoBucksWidget = ({ courseId }) => {
  const intl = useIntl();
  const {
    balance,
    totalPossible,
    totalEarned,
    remainingRewards,
    completedUnits,
    totalUnits,
    progress,
    isLoading,
    error,
  } = useToyoBucksData(courseId);

  // Don't render if no rewards configured or if there's an error
  if (!isLoading && (totalPossible === 0 || error)) {
    return null;
  }

  if (isLoading) {
    return (
      <Card className="toyo-bucks-widget mb-4">
        <Card.Header title={intl.formatMessage(messages.widgetTitle)} />
        <Card.Section>
          <Skeleton height={60} />
          <Skeleton height={80} className="mt-3" />
        </Card.Section>
      </Card>
    );
  }

  return (
    <Card className="toyo-bucks-widget mb-4">
      <Card.Header
        title={
          <div className="d-flex align-items-center">
            <Icon src={MonetizationOn} className="toyo-bucks-header-icon mr-2" />
            <span>{intl.formatMessage(messages.widgetTitle)}</span>
          </div>
        }
      />
      <Card.Section>
        {/* Current Balance */}
        <div className="toyo-bucks-balance-section">
          <div className="toyo-bucks-label">{intl.formatMessage(messages.yourBalance)}</div>
          <div className="toyo-bucks-balance-amount">{formatToyoBucks(balance)}</div>
        </div>

        {/* Course Progress */}
        <div className="toyo-bucks-course-section">
          <div className="toyo-bucks-section-title">{intl.formatMessage(messages.thisCourse)}</div>

          <div className="toyo-bucks-stat-row">
            <div className="toyo-bucks-stat">
              <span className="toyo-bucks-stat-label">{intl.formatMessage(messages.unitsCompleted)}</span>
              <span className="toyo-bucks-stat-value">
                {completedUnits}/{totalUnits}
              </span>
            </div>
          </div>

          <div className="toyo-bucks-stat-row">
            <div className="toyo-bucks-stat">
              <span className="toyo-bucks-stat-label">{intl.formatMessage(messages.earned)}</span>
              <span className="toyo-bucks-stat-value toyo-bucks-earned">
                {formatToyoBucks(totalEarned)}
              </span>
            </div>
          </div>

          <div className="toyo-bucks-stat-row">
            <div className="toyo-bucks-stat">
              <span className="toyo-bucks-stat-label">{intl.formatMessage(messages.remaining)}</span>
              <span className="toyo-bucks-stat-value toyo-bucks-remaining">
                {formatToyoBucks(remainingRewards)}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="toyo-bucks-progress-section mt-3">
            <div className="toyo-bucks-progress-header mb-1">
              <span className="toyo-bucks-progress-label">{intl.formatMessage(messages.progress)}</span>
              <span className="toyo-bucks-progress-percent">{progress}%</span>
            </div>
            <ProgressBar
              now={progress}
              variant="warning"
              className="toyo-bucks-progress-bar"
            />
          </div>
        </div>
      </Card.Section>
    </Card>
  );
};

ToyoBucksWidget.propTypes = {
  courseId: PropTypes.string.isRequired,
};

export default ToyoBucksWidget;
