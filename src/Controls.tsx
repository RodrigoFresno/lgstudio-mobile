import { useControls, folder, Leva } from 'leva';
import { LevaContainer } from './components/LevaContainer/LevaContainer';
import languages from './utils/languages';

export const useLevaControls = ({
  containerRender,
}: {
  containerRender: {
    bgType: (props: { value: number; setValue: (v: number) => void }) => React.ReactNode;
  };
}) => {
  const langName = 'pt-BR' as const;
  const lang = languages[langName];

  // Os ajustes avançados de refração, Fresnel, brilho, desfoque e sombra
  // permanecem com valores internos estáveis, sem controles extras na interface.
  const [controls, controlsAPI] = useControls(
    () => ({
      bgType: LevaContainer({
        label: lang['editor.bgType'],
        contentValue: 0,
        content: containerRender.bgType,
      }),
      [lang['editor.shapeSettings']]: folder({
        shapeWidth: {
          label: lang['editor.shapeWidth'],
          min: 20,
          max: 800,
          step: 1,
          value: 200,
        },
        shapeHeight: {
          label: lang['editor.shapeHeight'],
          min: 20,
          max: 800,
          step: 1,
          value: 200,
        },
        shapeRadius: {
          label: lang['editor.shapeRadius'],
          min: 0,
          max: 100,
          step: 0.1,
          value: 80,
        },
        shapeRoundness: {
          label: lang['editor.shapeRoundness'],
          min: 2,
          max: 7,
          step: 0.01,
          value: 5,
        },
        mergeRate: {
          label: lang['editor.mergeRate'],
          min: 0,
          max: 0.3,
          step: 0.01,
          value: 0.05,
        },
        showShape1: {
          label: lang['editor.showShape1'],
          value: false,
        },
      }),
    }),
    [],
  );

  const levaGlobal = (
    <Leva
      theme={{
        sizes: {
          rootWidth: lang['_settings'].rootWidth,
          numberInputMinWidth: lang['_settings'].numberInputMinWidth,
          controlWidth: lang['_settings'].controlWidth,
        },
        space: {
          colGap: '5px',
        },
      }}
    />
  );

  return {
    controls: {
      ...controls,
      refThickness: 20,
      refDistance: 0.05,
      refFactor: 1.4,
      refDispersion: 7,
      refFresnelRange: 30,
      refFresnelFactor: 20,
      refFresnelHardness: 20,
      glareRange: 30,
      glareHardness: 20,
      glareConvergence: 50,
      glareAngle: -45,
      glareFactor: 90,
      glareOppositeFactor: 80,
      blurRadius: 1,
      blurEdge: true,
      tint: { r: 255, g: 255, b: 255, a: 0 },
      shadowExpand: 25,
      shadowFactor: 15,
      step: 9,
      springSizeFactor: 10,
    },
    controlsAPI,
    lang,
    langName,
    levaGlobal,
  };
};
