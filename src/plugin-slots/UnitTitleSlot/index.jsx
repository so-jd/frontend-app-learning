import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { PluginSlot } from '@openedx/frontend-plugin-framework';
import { useIntl } from '@edx/frontend-platform/i18n';
import { Badge } from '@openedx/paragon';

import { BookmarkButton } from '@src/courseware/course/bookmark';
import messages from '@src/courseware/course/sequence/messages';
import useToyoBucksRewards from '@src/courseware/course/sequence/sequence-navigation/useToyoBucksRewards';

const UnitTitleSlot = ({
  unitId,
  unit,
  renderUnitNavigation,
}) => {
  const { formatMessage } = useIntl();
  const { courseId } = useSelector(state => state.courseware);
  const { rewardsMap } = useToyoBucksRewards(courseId);
  const isProcessing = unit.bookmarkedUpdateState === 'loading';

  const reward = rewardsMap[unitId];
  const hasToyoBucks = reward && reward.rewardAmount > 0;

  return (
    <PluginSlot
      id="org.openedx.frontend.learning.unit_title.v1"
      idAliases={['unit_title_slot']}
      pluginProps={{
        unitId,
        unit,
        isEnabledOutlineSidebar: true,
        renderUnitNavigation,
      }}
    >
      <div className="d-flex justify-content-between">
        <div className="mb-0">
          <h3 className="h3">{unit.title}</h3>
          {hasToyoBucks && (
            <div className="mt-2">
              <Badge variant={reward.claimed ? 'success' : 'info'} className="mr-2">
                {reward.claimed ? 'Earned' : 'Worth'} {reward.rewardAmount} Toyo Bucks
              </Badge>
              {reward.claimed && (
                <Badge variant="light" className="text-success">
                  ✓ Claimed
                </Badge>
              )}
            </div>
          )}
        </div>
        {renderUnitNavigation(true)}
      </div>
      <p className="sr-only">{formatMessage(messages.headerPlaceholder)}</p>
      <BookmarkButton
        unitId={unit.id}
        isBookmarked={unit.bookmarked}
        isProcessing={isProcessing}
      />
    </PluginSlot>
  );
};

UnitTitleSlot.propTypes = {
  unitId: PropTypes.string.isRequired,
  unit: PropTypes.shape({
    id: PropTypes.string.isRequired,
    bookmarked: PropTypes.bool.isRequired,
    title: PropTypes.string.isRequired,
    bookmarkedUpdateState: PropTypes.string.isRequired,
  }).isRequired,
  renderUnitNavigation: PropTypes.func.isRequired,
};

export default UnitTitleSlot;
