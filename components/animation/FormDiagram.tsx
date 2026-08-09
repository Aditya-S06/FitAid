import Svg, { Circle, Ellipse, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { View, StyleSheet } from 'react-native';

import { colors } from '@/constants/theme';
import type { FormPoseId } from '@/types';

interface FormDiagramProps {
  pose: FormPoseId;
  height?: number;
  label?: string;
  highlight?: 'correct' | 'mistake' | 'neutral';
}

/**
 * Offline schematic form diagrams — teach setup/peak positions without video.
 * Not photoreal anatomy; cyan accents mark active segments.
 */
export function FormDiagram({
  pose,
  height = 220,
  label,
  highlight = 'correct',
}: FormDiagramProps) {
  const accent =
    highlight === 'mistake'
      ? colors.danger
      : highlight === 'neutral'
        ? colors.textMuted
        : colors.accent;
  const muted = colors.bodyOutline;

  return (
    <View style={[styles.wrap, { height }]} accessibilityLabel={label ?? `Form diagram: ${pose}`}>
      <Svg width="100%" height="100%" viewBox="0 0 200 240">
        {/* Floor line */}
        <Line x1={20} y1={220} x2={180} y2={220} stroke={colors.border} strokeWidth={1} />

        {renderPose(pose, accent, muted)}

        {label ? (
          <SvgText
            x={100}
            y={16}
            fill={colors.textSecondary}
            fontSize={9}
            textAnchor="middle"
            fontWeight="600"
          >
            {label.toUpperCase()}
          </SvgText>
        ) : null}
      </Svg>
    </View>
  );
}

function Stick({
  color,
  head,
  neck,
  hip,
  lShoulder,
  rShoulder,
  lElbow,
  rElbow,
  lHand,
  rHand,
  lKnee,
  rKnee,
  lFoot,
  rFoot,
  active,
}: {
  color: string;
  head: [number, number];
  neck: [number, number];
  hip: [number, number];
  lShoulder: [number, number];
  rShoulder: [number, number];
  lElbow: [number, number];
  rElbow: [number, number];
  lHand: [number, number];
  rHand: [number, number];
  lKnee: [number, number];
  rKnee: [number, number];
  lFoot: [number, number];
  rFoot: [number, number];
  active?: Array<'neck' | 'arms' | 'torso' | 'legs' | 'foot'>;
}) {
  const a = new Set(active ?? []);
  const c = (part: 'neck' | 'arms' | 'torso' | 'legs' | 'foot') =>
    a.has(part) ? color : colors.textMuted;
  const w = (part: 'neck' | 'arms' | 'torso' | 'legs' | 'foot') => (a.has(part) ? 3.5 : 2.5);

  return (
    <G>
      <Circle cx={head[0]} cy={head[1]} r={12} fill={colors.bodySilhouette} stroke={c('neck')} strokeWidth={2} />
      <Line x1={neck[0]} y1={neck[1]} x2={hip[0]} y2={hip[1]} stroke={c('torso')} strokeWidth={w('torso')} strokeLinecap="round" />
      <Line x1={lShoulder[0]} y1={lShoulder[1]} x2={rShoulder[0]} y2={rShoulder[1]} stroke={c('torso')} strokeWidth={w('torso')} />
      <Line x1={lShoulder[0]} y1={lShoulder[1]} x2={lElbow[0]} y2={lElbow[1]} stroke={c('arms')} strokeWidth={w('arms')} strokeLinecap="round" />
      <Line x1={lElbow[0]} y1={lElbow[1]} x2={lHand[0]} y2={lHand[1]} stroke={c('arms')} strokeWidth={w('arms')} strokeLinecap="round" />
      <Line x1={rShoulder[0]} y1={rShoulder[1]} x2={rElbow[0]} y2={rElbow[1]} stroke={c('arms')} strokeWidth={w('arms')} strokeLinecap="round" />
      <Line x1={rElbow[0]} y1={rElbow[1]} x2={rHand[0]} y2={rHand[1]} stroke={c('arms')} strokeWidth={w('arms')} strokeLinecap="round" />
      <Line x1={hip[0]} y1={hip[1]} x2={lKnee[0]} y2={lKnee[1]} stroke={c('legs')} strokeWidth={w('legs')} strokeLinecap="round" />
      <Line x1={lKnee[0]} y1={lKnee[1]} x2={lFoot[0]} y2={lFoot[1]} stroke={c('legs')} strokeWidth={w('legs')} strokeLinecap="round" />
      <Line x1={hip[0]} y1={hip[1]} x2={rKnee[0]} y2={rKnee[1]} stroke={c('legs')} strokeWidth={w('legs')} strokeLinecap="round" />
      <Line x1={rKnee[0]} y1={rKnee[1]} x2={rFoot[0]} y2={rFoot[1]} stroke={c('legs')} strokeWidth={w('legs')} strokeLinecap="round" />
      {/* feet markers */}
      <Line x1={lFoot[0] - 6} y1={lFoot[1]} x2={lFoot[0] + 8} y2={lFoot[1]} stroke={c('foot')} strokeWidth={a.has('foot') ? 3 : 2} strokeLinecap="round" />
      <Line x1={rFoot[0] - 6} y1={rFoot[1]} x2={rFoot[0] + 8} y2={rFoot[1]} stroke={c('foot')} strokeWidth={a.has('foot') ? 3 : 2} strokeLinecap="round" />
    </G>
  );
}

function renderPose(pose: FormPoseId, accent: string, muted: string) {
  switch (pose) {
    case 'seated-neutral':
      return (
        <G>
          <Rect x={70} y={150} width={60} height={40} rx={4} fill={colors.card} stroke={muted} />
          <Stick
            color={accent}
            head={[100, 70]}
            neck={[100, 82]}
            hip={[100, 150]}
            lShoulder={[78, 100]}
            rShoulder={[122, 100]}
            lElbow={[70, 130]}
            rElbow={[130, 130]}
            lHand={[68, 155]}
            rHand={[132, 155]}
            lKnee={[85, 185]}
            rKnee={[115, 185]}
            lFoot={[80, 218]}
            rFoot={[120, 218]}
            active={['torso']}
          />
          {/* slight forward head indicator */}
          <Circle cx={108} cy={70} r={2} fill={muted} opacity={0.5} />
        </G>
      );

    case 'seated-chin-tuck':
      return (
        <G>
          <Rect x={70} y={150} width={60} height={40} rx={4} fill={colors.card} stroke={muted} />
          <Stick
            color={accent}
            head={[96, 72]}
            neck={[98, 84]}
            hip={[100, 150]}
            lShoulder={[78, 100]}
            rShoulder={[122, 100]}
            lElbow={[70, 130]}
            rElbow={[130, 130]}
            lHand={[68, 155]}
            rHand={[132, 155]}
            lKnee={[85, 185]}
            rKnee={[115, 185]}
            lFoot={[80, 218]}
            rFoot={[120, 218]}
            active={['neck']}
          />
          {/* motion arrow back */}
          <Path d="M120 68 L108 68" stroke={accent} strokeWidth={2} fill="none" markerEnd="url(#arrow)" />
          <Path d="M110 64 L104 68 L110 72" stroke={accent} strokeWidth={2} fill="none" />
          <SvgText x={130} y={72} fill={accent} fontSize={8}>
            back
          </SvgText>
        </G>
      );

    case 'wall-slide-start':
      return (
        <G>
          <Line x1={150} y1={40} x2={150} y2={220} stroke={muted} strokeWidth={3} />
          <Stick
            color={accent}
            head={[120, 55]}
            neck={[120, 68]}
            hip={[120, 140]}
            lShoulder={[100, 85]}
            rShoulder={[140, 85]}
            lElbow={[95, 115]}
            rElbow={[148, 115]}
            lHand={[95, 140]}
            rHand={[148, 145]}
            lKnee={[110, 175]}
            rKnee={[130, 175]}
            lFoot={[105, 218]}
            rFoot={[135, 218]}
            active={['arms']}
          />
        </G>
      );

    case 'wall-slide-top':
      return (
        <G>
          <Line x1={150} y1={40} x2={150} y2={220} stroke={muted} strokeWidth={3} />
          <Stick
            color={accent}
            head={[120, 55]}
            neck={[120, 68]}
            hip={[120, 140]}
            lShoulder={[100, 85]}
            rShoulder={[140, 85]}
            lElbow={[100, 60]}
            rElbow={[148, 55]}
            lHand={[105, 35]}
            rHand={[148, 32]}
            lKnee={[110, 175]}
            rKnee={[130, 175]}
            lFoot={[105, 218]}
            rFoot={[135, 218]}
            active={['arms', 'torso']}
          />
          <Path d="M148 120 L148 50" stroke={accent} strokeWidth={1.5} strokeDasharray="4 3" />
        </G>
      );

    case 'open-book-closed':
      return (
        <G>
          {/* side-lying curled */}
          <Ellipse cx={100} cy={160} rx={50} ry={18} fill={colors.bodySilhouette} stroke={muted} />
          <Circle cx={55} cy={150} r={12} fill={colors.bodySilhouette} stroke={accent} strokeWidth={2} />
          <Line x1={65} y1={155} x2={120} y2={150} stroke={muted} strokeWidth={3} />
          <Line x1={90} y1={150} x2={100} y2={120} stroke={accent} strokeWidth={3} />
          <Circle cx={100} cy={112} r={5} fill={accent} />
        </G>
      );

    case 'open-book-open':
      return (
        <G>
          <Ellipse cx={100} cy={160} rx={50} ry={18} fill={colors.bodySilhouette} stroke={muted} />
          <Circle cx={55} cy={150} r={12} fill={colors.bodySilhouette} stroke={muted} strokeWidth={2} />
          <Line x1={65} y1={155} x2={120} y2={150} stroke={muted} strokeWidth={3} />
          <Line x1={90} y1={150} x2={130} y2={100} stroke={accent} strokeWidth={3.5} />
          <Circle cx={135} cy={92} r={5} fill={accent} />
          <Path d="M100 120 Q120 90 135 95" stroke={accent} strokeWidth={1.5} fill="none" strokeDasharray="3 2" />
        </G>
      );

    case 'band-pull-start':
      return (
        <G>
          <Stick
            color={accent}
            head={[100, 45]}
            neck={[100, 58]}
            hip={[100, 130]}
            lShoulder={[78, 75]}
            rShoulder={[122, 75]}
            lElbow={[60, 95]}
            rElbow={[140, 95]}
            lHand={[55, 110]}
            rHand={[145, 110]}
            lKnee={[90, 170]}
            rKnee={[110, 170]}
            lFoot={[85, 218]}
            rFoot={[115, 218]}
            active={['arms']}
          />
          <Line x1={55} y1={110} x2={145} y2={110} stroke={accent} strokeWidth={2} strokeDasharray="6 3" />
        </G>
      );

    case 'band-pull-end':
      return (
        <G>
          <Stick
            color={accent}
            head={[100, 45]}
            neck={[100, 58]}
            hip={[100, 130]}
            lShoulder={[78, 75]}
            rShoulder={[122, 75]}
            lElbow={[45, 90]}
            rElbow={[155, 90]}
            lHand={[30, 95]}
            rHand={[170, 95]}
            lKnee={[90, 170]}
            rKnee={[110, 170]}
            lFoot={[85, 218]}
            rFoot={[115, 218]}
            active={['arms', 'torso']}
          />
          <Line x1={30} y1={95} x2={170} y2={95} stroke={accent} strokeWidth={2} strokeDasharray="6 3" />
        </G>
      );

    case 'prone-y-down':
    case 'prone-y-up': {
      const up = pose === 'prone-y-up';
      return (
        <G>
          {/* prone body */}
          <Ellipse cx={100} cy={130} rx={22} ry={55} fill={colors.bodySilhouette} stroke={muted} />
          <Circle cx={100} cy={70} r={12} fill={colors.bodySilhouette} stroke={muted} />
          <Line
            x1={100}
            y1={95}
            x2={55}
            y2={up ? 55 : 85}
            stroke={accent}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <Line
            x1={100}
            y1={95}
            x2={145}
            y2={up ? 55 : 85}
            stroke={accent}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          {up && (
            <SvgText x={100} y={40} fill={accent} fontSize={8} textAnchor="middle">
              lift
            </SvgText>
          )}
        </G>
      );
    }

    case 'doorway-pec':
      return (
        <G>
          <Line x1={50} y1={40} x2={50} y2={220} stroke={muted} strokeWidth={4} />
          <Stick
            color={accent}
            head={[100, 50]}
            neck={[100, 62]}
            hip={[110, 135]}
            lShoulder={[80, 80]}
            rShoulder={[120, 80]}
            lElbow={[55, 100]}
            rElbow={[140, 110]}
            lHand={[50, 120]}
            rHand={[150, 140]}
            lKnee={[100, 175]}
            rKnee={[130, 175]}
            lFoot={[95, 218]}
            rFoot={[140, 218]}
            active={['arms', 'torso']}
          />
        </G>
      );

    case 'half-kneel-start':
    case 'half-kneel-stretch': {
      const stretch = pose === 'half-kneel-stretch';
      return (
        <G>
          <Stick
            color={accent}
            head={[stretch ? 105 : 100, 45]}
            neck={[stretch ? 105 : 100, 58]}
            hip={[100, 130]}
            lShoulder={[80, 75]}
            rShoulder={[120, 75]}
            lElbow={[70, 105]}
            rElbow={[135, 95]}
            lHand={[65, 130]}
            rHand={stretch ? [140, 55] : [140, 120]}
            lKnee={[70, 175]}
            rKnee={[130, 160]}
            lFoot={[55, 218]}
            rFoot={[145, 218]}
            active={['legs', 'torso']}
          />
          {stretch && (
            <SvgText x={55} y={140} fill={accent} fontSize={8}>
              tuck + glute
            </SvgText>
          )}
        </G>
      );
    }

    case 'er-start':
    case 'er-end': {
      const open = pose === 'er-end';
      return (
        <G>
          <Stick
            color={accent}
            head={[100, 45]}
            neck={[100, 58]}
            hip={[100, 130]}
            lShoulder={[78, 75]}
            rShoulder={[122, 75]}
            lElbow={[70, 110]}
            rElbow={[130, 105]}
            lHand={[65, 140]}
            rHand={open ? [160, 105] : [130, 140]}
            lKnee={[90, 170]}
            rKnee={[110, 170]}
            lFoot={[85, 218]}
            rFoot={[115, 218]}
            active={['arms']}
          />
          <SvgText x={140} y={90} fill={accent} fontSize={8}>
            {open ? 'ER' : 'start'}
          </SvgText>
        </G>
      );
    }

    case 'plank':
      return (
        <G>
          <Stick
            color={accent}
            head={[48, 100]}
            neck={[60, 105]}
            hip={[120, 110]}
            lShoulder={[70, 110]}
            rShoulder={[70, 110]}
            lElbow={[55, 140]}
            rElbow={[55, 140]}
            lHand={[50, 160]}
            rHand={[50, 160]}
            lKnee={[150, 120]}
            rKnee={[150, 120]}
            lFoot={[175, 125]}
            rFoot={[175, 125]}
            active={['torso', 'legs']}
          />
          {/* ground contact hands/toes simplified */}
          <Line x1={40} y1={165} x2={180} y2={130} stroke={accent} strokeWidth={1} strokeDasharray="4 3" opacity={0.5} />
        </G>
      );

    case 'pushup-low':
      return (
        <G>
          <Stick
            color={accent}
            head={[52, 130]}
            neck={[65, 135]}
            hip={[125, 140]}
            lShoulder={[75, 140]}
            rShoulder={[75, 140]}
            lElbow={[55, 155]}
            rElbow={[55, 155]}
            lHand={[48, 175]}
            rHand={[48, 175]}
            lKnee={[155, 145]}
            rKnee={[155, 145]}
            lFoot={[178, 140]}
            rFoot={[178, 140]}
            active={['arms', 'torso']}
          />
          <SvgText x={100} y={100} fill={accent} fontSize={8} textAnchor="middle">
            lower chest
          </SvgText>
        </G>
      );

    case 'squat-stand':
      return (
        <Stick
          color={accent}
          head={[100, 40]}
          neck={[100, 52]}
          hip={[100, 120]}
          lShoulder={[78, 70]}
          rShoulder={[122, 70]}
          lElbow={[70, 100]}
          rElbow={[130, 95]}
          lHand={[75, 90]}
          rHand={[125, 90]}
          lKnee={[88, 165]}
          rKnee={[112, 165]}
          lFoot={[82, 218]}
          rFoot={[118, 218]}
          active={['legs']}
        />
      );

    case 'squat-depth':
      return (
        <G>
          <Stick
            color={accent}
            head={[100, 70]}
            neck={[100, 82]}
            hip={[100, 145]}
            lShoulder={[78, 100]}
            rShoulder={[122, 100]}
            lElbow={[70, 125]}
            rElbow={[130, 120]}
            lHand={[85, 115]}
            rHand={[115, 115]}
            lKnee={[75, 180]}
            rKnee={[125, 180]}
            lFoot={[70, 218]}
            rFoot={[130, 218]}
            active={['legs', 'torso']}
          />
          {/* knee track arrows */}
          <Path d="M75 175 L75 165" stroke={accent} strokeWidth={1.5} />
          <SvgText x={100} y={55} fill={accent} fontSize={8} textAnchor="middle">
            knees track mid-foot
          </SvgText>
        </G>
      );

    case 'hinge-stand':
      return (
        <Stick
          color={accent}
          head={[100, 40]}
          neck={[100, 52]}
          hip={[100, 120]}
          lShoulder={[80, 70]}
          rShoulder={[120, 70]}
          lElbow={[75, 105]}
          rElbow={[125, 105]}
          lHand={[80, 135]}
          rHand={[120, 135]}
          lKnee={[92, 165]}
          rKnee={[108, 165]}
          lFoot={[88, 218]}
          rFoot={[112, 218]}
          active={['legs']}
        />
      );

    case 'hinge-bottom':
      return (
        <G>
          <Stick
            color={accent}
            head={[70, 75]}
            neck={[78, 88]}
            hip={[115, 125]}
            lShoulder={[70, 100]}
            rShoulder={[95, 95]}
            lElbow={[75, 130]}
            rElbow={[100, 125]}
            lHand={[90, 155]}
            rHand={[110, 150]}
            lKnee={[105, 165]}
            rKnee={[125, 165]}
            lFoot={[95, 218]}
            rFoot={[130, 218]}
            active={['legs', 'torso']}
          />
          <SvgText x={140} y={100} fill={accent} fontSize={8}>
            hips back
          </SvgText>
        </G>
      );

    case 'row-hang':
    case 'row-pull': {
      const pull = pose === 'row-pull';
      return (
        <G>
          <Rect x={40} y={100} width={30} height={50} rx={3} fill={colors.card} stroke={muted} />
          <Stick
            color={accent}
            head={[85, 55]}
            neck={[90, 68]}
            hip={[130, 120]}
            lShoulder={[70, 85]}
            rShoulder={[110, 80]}
            lElbow={[55, 100]}
            rElbow={pull ? [115, 95] : [125, 120]}
            lHand={[50, 110]}
            rHand={pull ? [105, 85] : [130, 150]}
            lKnee={[120, 165]}
            rKnee={[150, 160]}
            lFoot={[115, 218]}
            rFoot={[160, 218]}
            active={['arms', 'torso']}
          />
        </G>
      );
    }

    case 'press-start':
    case 'press-top': {
      const top = pose === 'press-top';
      return (
        <Stick
          color={accent}
          head={[100, 40]}
          neck={[100, 52]}
          hip={[100, 125]}
          lShoulder={[78, 70]}
          rShoulder={[122, 70]}
          lElbow={top ? [70, 40] : [65, 95]}
          rElbow={top ? [130, 40] : [135, 95]}
          lHand={top ? [75, 20] : [78, 75]}
          rHand={top ? [125, 20] : [122, 75]}
          lKnee={[90, 168]}
          rKnee={[110, 168]}
          lFoot={[85, 218]}
          rFoot={[115, 218]}
          active={['arms', 'torso']}
        />
      );
    }

    case 'split-stand':
    case 'split-low': {
      const low = pose === 'split-low';
      return (
        <G>
          <Stick
            color={accent}
            head={[100, low ? 55 : 40]}
            neck={[100, low ? 68 : 52]}
            hip={[100, low ? 140 : 120]}
            lShoulder={[80, low ? 85 : 70]}
            rShoulder={[120, low ? 85 : 70]}
            lElbow={[70, low ? 115 : 100]}
            rElbow={[130, low ? 115 : 100]}
            lHand={[65, low ? 140 : 125]}
            rHand={[135, low ? 140 : 125]}
            lKnee={[70, low ? 175 : 160]}
            rKnee={[140, low ? 190 : 175]}
            lFoot={[55, 218]}
            rFoot={[160, 218]}
            active={['legs']}
          />
          {low && (
            <SvgText x={70} y={150} fill={accent} fontSize={7}>
              track
            </SvgText>
          )}
        </G>
      );
    }

    case 'bridge-down':
    case 'bridge-up': {
      const up = pose === 'bridge-up';
      return (
        <G>
          <Line
            x1={50}
            y1={up ? 140 : 160}
            x2={150}
            y2={up ? 140 : 160}
            stroke={accent}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <Circle cx={45} cy={up ? 145 : 165} r={10} fill={colors.bodySilhouette} stroke={muted} />
          <Line x1={150} y1={up ? 140 : 160} x2={165} y2={200} stroke={muted} strokeWidth={3} />
          <Line x1={165} y1={200} x2={175} y2={218} stroke={muted} strokeWidth={3} />
          {up && (
            <SvgText x={100} y={120} fill={accent} fontSize={8} textAnchor="middle">
              glute squeeze
            </SvgText>
          )}
        </G>
      );
    }

    case 'side-lie-leg-down':
    case 'side-lie-leg-up': {
      const up = pose === 'side-lie-leg-up';
      return (
        <G>
          <Ellipse cx={90} cy={150} rx={45} ry={16} fill={colors.bodySilhouette} stroke={muted} />
          <Circle cx={50} cy={145} r={11} fill={colors.bodySilhouette} stroke={muted} />
          <Line x1={110} y1={150} x2={160} y2={up ? 110 : 155} stroke={accent} strokeWidth={4} strokeLinecap="round" />
          <Line x1={110} y1={155} x2={155} y2={175} stroke={muted} strokeWidth={3} />
          {up && (
            <SvgText x={150} y={95} fill={accent} fontSize={8}>
              heel leads
            </SvgText>
          )}
        </G>
      );
    }

    case 'seated-hip-ir-start':
    case 'seated-hip-ir-end': {
      const ir = pose === 'seated-hip-ir-end';
      return (
        <G>
          <Rect x={65} y={140} width={70} height={35} rx={4} fill={colors.card} stroke={muted} />
          <Stick
            color={accent}
            head={[100, 60]}
            neck={[100, 72]}
            hip={[100, 140]}
            lShoulder={[78, 90]}
            rShoulder={[122, 90]}
            lElbow={[70, 120]}
            rElbow={[130, 120]}
            lHand={[68, 145]}
            rHand={[132, 145]}
            lKnee={ir ? [70, 175] : [80, 180]}
            rKnee={[120, 180]}
            lFoot={ir ? [50, 200] : [75, 218]}
            rFoot={[125, 218]}
            active={['legs']}
          />
          {ir && (
            <SvgText x={40} y={170} fill={accent} fontSize={8}>
              IR
            </SvgText>
          )}
        </G>
      );
    }

    case 'foot-flat':
    case 'foot-dome': {
      const dome = pose === 'foot-dome';
      return (
        <G>
          {/* enlarged foot side view */}
          <Path
            d={
              dome
                ? 'M40 180 Q100 140 170 180 L165 195 Q100 170 45 195 Z'
                : 'M40 185 Q100 175 170 185 L165 200 Q100 195 45 200 Z'
            }
            fill={colors.bodySilhouette}
            stroke={accent}
            strokeWidth={2.5}
          />
          <Ellipse cx={55} cy={192} rx={10} ry={6} fill={muted} />
          <SvgText x={100} y={130} fill={accent} fontSize={9} textAnchor="middle">
            {dome ? 'dome arch · toes long' : 'tripod contact'}
          </SvgText>
          <Circle cx={50} cy={200} r={3} fill={accent} />
          <Circle cx={100} cy={dome ? 175 : 190} r={3} fill={accent} />
          <Circle cx={155} cy={200} r={3} fill={accent} />
        </G>
      );
    }

    case 'single-leg':
      return (
        <G>
          <Stick
            color={accent}
            head={[100, 40]}
            neck={[100, 52]}
            hip={[100, 120]}
            lShoulder={[78, 70]}
            rShoulder={[122, 70]}
            lElbow={[65, 100]}
            rElbow={[135, 100]}
            lHand={[55, 120]}
            rHand={[145, 120]}
            lKnee={[100, 165]}
            rKnee={[125, 145]}
            lFoot={[100, 218]}
            rFoot={[140, 170]}
            active={['legs', 'foot']}
          />
          <Line x1={70} y1={115} x2={130} y2={115} stroke={accent} strokeWidth={1} strokeDasharray="3 2" />
          <SvgText x={100} y={108} fill={accent} fontSize={7} textAnchor="middle">
            level hips
          </SvgText>
        </G>
      );

    case 'monster-stance':
    case 'monster-step': {
      const step = pose === 'monster-step';
      return (
        <G>
          <Stick
            color={accent}
            head={[100, 50]}
            neck={[100, 62]}
            hip={[100, 125]}
            lShoulder={[78, 80]}
            rShoulder={[122, 80]}
            lElbow={[70, 110]}
            rElbow={[130, 110]}
            lHand={[65, 135]}
            rHand={[135, 135]}
            lKnee={[75, 165]}
            rKnee={[step ? 145 : 125, 165]}
            lFoot={[65, 218]}
            rFoot={[step ? 160 : 135, 218]}
            active={['legs']}
          />
          <Line
            x1={75}
            y1={160}
            x2={step ? 145 : 125}
            y2={160}
            stroke={accent}
            strokeWidth={2}
            strokeDasharray="5 3"
          />
          <SvgText x={100} y={35} fill={accent} fontSize={8} textAnchor="middle">
            band tension
          </SvgText>
        </G>
      );
    }

    case 'toe-yoga-big':
    case 'toe-yoga-lesser': {
      const big = pose === 'toe-yoga-big';
      return (
        <G>
          <Ellipse cx={100} cy={160} rx={55} ry={30} fill={colors.bodySilhouette} stroke={muted} />
          {/* toes */}
          <Ellipse cx={60} cy={big ? 130 : 145} rx={8} ry={12} fill={big ? accent : muted} stroke={accent} />
          <Ellipse cx={80} cy={big ? 145 : 128} rx={7} ry={11} fill={big ? muted : accent} stroke={accent} />
          <Ellipse cx={100} cy={big ? 145 : 125} rx={7} ry={11} fill={big ? muted : accent} stroke={accent} />
          <Ellipse cx={120} cy={big ? 145 : 128} rx={7} ry={11} fill={big ? muted : accent} stroke={accent} />
          <Ellipse cx={140} cy={big ? 145 : 130} rx={7} ry={11} fill={big ? muted : accent} stroke={accent} />
          <SvgText x={100} y={100} fill={accent} fontSize={9} textAnchor="middle">
            {big ? 'big toe UP · others down' : 'lesser toes UP · big toe down'}
          </SvgText>
        </G>
      );
    }

    case 'wall-sit':
      return (
        <G>
          <Line x1={150} y1={40} x2={150} y2={220} stroke={muted} strokeWidth={3} />
          <Stick
            color={accent}
            head={[115, 55]}
            neck={[115, 68]}
            hip={[115, 130]}
            lShoulder={[95, 85]}
            rShoulder={[135, 85]}
            lElbow={[85, 115]}
            rElbow={[140, 115]}
            lHand={[80, 140]}
            rHand={[142, 140]}
            lKnee={[90, 165]}
            rKnee={[125, 165]}
            lFoot={[85, 218]}
            rFoot={[120, 218]}
            active={['legs']}
          />
          <Line x1={90} y1={160} x2={90} y2={200} stroke={accent} strokeWidth={1.5} strokeDasharray="3 2" />
          <SvgText x={55} y={180} fill={accent} fontSize={7}>
            track
          </SvgText>
        </G>
      );

    case 'sl-rdl':
      return (
        <G>
          <Stick
            color={accent}
            head={[70, 70]}
            neck={[78, 82]}
            hip={[110, 120]}
            lShoulder={[70, 95]}
            rShoulder={[95, 90]}
            lElbow={[75, 125]}
            rElbow={[100, 120]}
            lHand={[90, 150]}
            rHand={[115, 145]}
            lKnee={[115, 160]}
            rKnee={[145, 140]}
            lFoot={[110, 218]}
            rFoot={[170, 155]}
            active={['legs', 'torso']}
          />
          <SvgText x={140} y={100} fill={accent} fontSize={7}>
            square pelvis
          </SvgText>
        </G>
      );

    case 'gait-stance':
    case 'gait-step': {
      const step = pose === 'gait-step';
      return (
        <G>
          <Stick
            color={accent}
            head={[100, 40]}
            neck={[100, 52]}
            hip={[100, 120]}
            lShoulder={[80, 70]}
            rShoulder={[120, 70]}
            lElbow={step ? [60, 100] : [70, 105]}
            rElbow={step ? [140, 95] : [130, 105]}
            lHand={step ? [50, 125] : [65, 130]}
            rHand={step ? [150, 115] : [135, 130]}
            lKnee={[85, 165]}
            rKnee={[125, step ? 150 : 165]}
            lFoot={[75, 218]}
            rFoot={[step ? 150 : 130, step ? 200 : 218]}
            active={['legs', 'foot']}
          />
          <SvgText x={100} y={28} fill={accent} fontSize={7} textAnchor="middle">
            soft knee · natural pace
          </SvgText>
        </G>
      );
    }

    default:
      return (
        <Stick
          color={accent}
          head={[100, 45]}
          neck={[100, 58]}
          hip={[100, 130]}
          lShoulder={[78, 75]}
          rShoulder={[122, 75]}
          lElbow={[70, 110]}
          rElbow={[130, 110]}
          lHand={[65, 140]}
          rHand={[135, 140]}
          lKnee={[90, 170]}
          rKnee={[110, 170]}
          lFoot={[85, 218]}
          rFoot={[115, 218]}
        />
      );
  }
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    backgroundColor: colors.bgElevated,
  },
});
