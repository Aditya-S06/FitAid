/**
 * Form teaching stills — requires live next to app code so Metro always resolves.
 * Files live under assets/images/form/{exerciseId}-{setup|peak|return}.jpg
 */
import type { ImageSourcePropType } from 'react-native';

export type StillPhaseId = 'setup' | 'peak' | 'return';

type Triple = Record<StillPhaseId, ImageSourcePropType>;

function triple(
  setup: ImageSourcePropType,
  peak: ImageSourcePropType,
  ret: ImageSourcePropType,
): Triple {
  return { setup, peak, return: ret };
}

export const ANIMATION_STILLS: Record<string, Triple> = {
  'chin-tuck': triple(
    require('../../assets/images/form/chin-tuck-setup.jpg'),
    require('../../assets/images/form/chin-tuck-peak.jpg'),
    require('../../assets/images/form/chin-tuck-return.jpg'),
  ),
  'scapular-wall-slide': triple(
    require('../../assets/images/form/scapular-wall-slide-setup.jpg'),
    require('../../assets/images/form/scapular-wall-slide-peak.jpg'),
    require('../../assets/images/form/scapular-wall-slide-return.jpg'),
  ),
  'thoracic-extension-open-book': triple(
    require('../../assets/images/form/thoracic-extension-open-book-setup.jpg'),
    require('../../assets/images/form/thoracic-extension-open-book-peak.jpg'),
    require('../../assets/images/form/thoracic-extension-open-book-return.jpg'),
  ),
  'band-pull-apart': triple(
    require('../../assets/images/form/band-pull-apart-setup.jpg'),
    require('../../assets/images/form/band-pull-apart-peak.jpg'),
    require('../../assets/images/form/band-pull-apart-return.jpg'),
  ),
  'prone-y-raise': triple(
    require('../../assets/images/form/prone-y-raise-setup.jpg'),
    require('../../assets/images/form/prone-y-raise-peak.jpg'),
    require('../../assets/images/form/prone-y-raise-return.jpg'),
  ),
  'doorway-pec-stretch': triple(
    require('../../assets/images/form/doorway-pec-stretch-setup.jpg'),
    require('../../assets/images/form/doorway-pec-stretch-peak.jpg'),
    require('../../assets/images/form/doorway-pec-stretch-return.jpg'),
  ),
  'hip-flexor-lunge-stretch': triple(
    require('../../assets/images/form/hip-flexor-lunge-stretch-setup.jpg'),
    require('../../assets/images/form/hip-flexor-lunge-stretch-peak.jpg'),
    require('../../assets/images/form/hip-flexor-lunge-stretch-return.jpg'),
  ),
  'band-external-rotation': triple(
    require('../../assets/images/form/band-external-rotation-setup.jpg'),
    require('../../assets/images/form/band-external-rotation-peak.jpg'),
    require('../../assets/images/form/band-external-rotation-return.jpg'),
  ),
};
