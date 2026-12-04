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
      refFresnelHardness: {
        label: lang['editor.refFresnelHardness'],
        min: 0,
        max: 100,
        step: 0.01,
        value: 20,
        render: () => false,
      },
      refFresnelFactor: {
        label: lang['editor.refFresnelFactor'],
        min: 0,
        max: 100,
        step: 0.01,
        value: 20,
      },
      glareRange: {
        label: lang['editor.glareRange'],
        min: 0,
        max: 100,
        step: 0.01,
        value: 30,
        render: () => false,
      },
      glareHardness: {
        label: lang['editor.glareHardness'],
        min: 0,
        max: 100,
        step: 0.01,
        value: 20,
        render: () => false,
      },
      glareFactor: {
        label: lang['editor.glareFactor'],
        min: 0,
        max: 120,
        step: 0.01,
        value: 90,
        render: () => false,
      },
      glareConvergence: {
        label: lang['editor.glareConvergence'],
        min: 0,
        max: 100,
        step: 0.01,
        value: 50,
      },
      glareOppositeFactor: {
        label: lang['editor.glareOppositeFactor'],
        min: 0,
        max: 100,
        step: 0.01,
        value: 80,
        render: () => false,
      },
      glareAngle: {
        label: lang['editor.glareAngle'],
        min: -180,
        max: 180,
        step: 0.01,
        value: -45,
      },
      blurRadius: {
        label: lang['editor.blurRadius'],
        min: 1,
        max: 200,
        step: 1,
        value: 1,
        render: () => false,
      },
      blurEdge: {
        label: lang['editor.blurEdge'],
        value: true,
        render: () => false,
      },
      tint: {
        label: lang['editor.tint'],
        value: { r: 255, b: 255, g: 255, a: 0 },
        render: () => false,
      },
      shadowExpand: {
        label: lang['editor.shadowExpand'],
        min: 2,
        max: 100,
        step: 0.01,
        value: 25,
      },
      shadowFactor: {
        label: lang['editor.shadowFactor'],
        min: 0,
        max: 100,
        step: 0.01,
        value: 15,
        render: () => false,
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
      animationSettings: folder({
        springSizeFactor: {
          label: lang['editor.springSizeFactor'],
          min: 0,
          max: 50,
          step: 0.01,
          value: 10,
        },
      }, {
        collapsed: true
      }),
      [lang['editor.debugSettings']]: folder({
        step: {
          label: 'Etapa de diagnóstico',
          value: 9,
          min: 0,
          max: 9,
          step: 1,
        },
      }, {
        collapsed: true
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
    controls,
    controlsAPI,
    lang,
    langName,
    levaGlobal,
  };
};
