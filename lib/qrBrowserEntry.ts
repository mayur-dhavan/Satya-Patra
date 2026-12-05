import QRCode from 'qrcode';
import {
  buildShareWarningText,
  buildSpeechScript,
  computeRiskVerdict,
  getNeverDoRules,
  getOfficialPortals,
} from './guidanceLogic.ts';
import { coerceUiLanguage, I18N } from './i18n.ts';
import {
  computeBoxCenterNorm,
  computeLoupePosition,
  computeLoupeSourceCrop,
  filterBoxesByCategory,
} from './loupeMath.ts';
import { buildPdfDocument, exportInspectionPdf } from './pdfReport.ts';

declare global {
  interface Window {
    NoticeXrayQR?: {
      toCanvas: typeof QRCode.toCanvas;
    };
    NoticeXrayI18N?: {
      I18N: typeof I18N;
      coerceUiLanguage: typeof coerceUiLanguage;
    };
    NoticeXrayPDF?: {
      buildPdfDocument: typeof buildPdfDocument;
      exportInspectionPdf: typeof exportInspectionPdf;
    };
    NoticeXrayGuidance?: {
      computeRiskVerdict: typeof computeRiskVerdict;
      getOfficialPortals: typeof getOfficialPortals;
      getNeverDoRules: typeof getNeverDoRules;
      buildSpeechScript: typeof buildSpeechScript;
      buildShareWarningText: typeof buildShareWarningText;
    };
    NoticeXrayLoupe?: {
      computeBoxCenterNorm: typeof computeBoxCenterNorm;
      computeLoupeSourceCrop: typeof computeLoupeSourceCrop;
      computeLoupePosition: typeof computeLoupePosition;
      filterBoxesByCategory: typeof filterBoxesByCategory;
    };
  }
}

window.NoticeXrayQR = {
  toCanvas: QRCode.toCanvas,
};

window.NoticeXrayI18N = {
  I18N,
  coerceUiLanguage,
};

window.NoticeXrayPDF = {
  buildPdfDocument,
  exportInspectionPdf,
};

window.NoticeXrayGuidance = {
  computeRiskVerdict,
  getOfficialPortals,
  getNeverDoRules,
  buildSpeechScript,
  buildShareWarningText,
};

window.NoticeXrayLoupe = {
  computeBoxCenterNorm,
  computeLoupeSourceCrop,
  computeLoupePosition,
  filterBoxesByCategory,
};
