import { useControls, folder, Leva } from 'leva';
// import { LevaImageUpload } from './components/LevaImageUpload/LevaImageUpload';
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

  const [controls, controlsAPI] = useControls(
    () => ({
      refThickness: {
        label: lang['editor.refThickness'],
        min: 1,
        max: 80,
        step: 0.01,
        value: 20,
      },
      refDistance: {
        label: lang['editor.refDistance'],
        min: 0,
        max: 0.2,
        step: 0.001,
        value: 0.05,
      },
      refFactor: {
        label: lang['editor.refFactor'],
        min: 1,
        max: 4,
        step: 0.01,
        value: 1.4,
      },
      refDispersion: {
        label: lang['editor.refDispersion'],
        min: 0,
        max: 50,
        step: 0.01,
        value: 7,
      },
      refFresnelRange: {
        label: lang['editor.refFresnelRange'],
        min: 0,
        max: 100,
        step: 0.01,
        value: 30,
      },
      refFresnelFactor: {
        label: lang['editor.refFresnelFactor'],
        min: 0,
        max: 100,
        step: 0.01,
        value: 20,
      },
      glareConvergence: {
        label: lang['editor.glareConvergence'],
        min: 0,
        max: 100,
        step: 0.01,
        value: 50,
      },
      glareAngle: {
        label: lang['editor.glareAngle'],
        min: -180,
        max: 180,
        step: 0.01,
        value: -45,
      },
      shadowExpand: {
        label: lang['editor.shadowExpand'],
        min: 2,
        max: 100,
        step: 0.01,
        value: 25,
      },
      bgType: LevaContainer({
        label: lang['editor.bgType'],
        contentValue: 0,
        content: containerRender.bgType,
      }),
      // customBgImage: LevaImageUpload({
      //   label: lang['editor.customBgImage'],
      //   file: undefined,
      //   // disabled: renderProps.isRendering,
      //   // alphaPatternColorA: '#bbb',
      //   // alphaPatternColorB: '#eee',
      // }),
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
    ></Leva>
  );

  return {
    controls: {
      ...controls,
      refFresnelHardness: 20,
      glareRange: 30,
      glareHardness: 20,
      glareFactor: 90,
      glareOppositeFactor: 80,
      blurRadius: 1,
      blurEdge: true,
      tint: { r: 255, g: 255, b: 255, a: 0 },
      shadowFactor: 15,
      step: 9,
      // Mantém o parâmetro interno usado pelo movimento elástico, sem exibir o painel de animação.
      springSizeFactor: 10,
    },
    controlsAPI,
    lang,
    langName,
    levaGlobal,
  };
};
