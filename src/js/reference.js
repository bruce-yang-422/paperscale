import { state, fmt } from './model.js';
import { t } from './i18n.js';

export function referenceObjects() {
  return state.data.metadata.reference_objects;
}

export function currentReference() {
  return referenceObjects().find(object => object.id === state.referenceId) || referenceObjects()[0];
}

export function referenceLabel(object) {
  return `${object.names?.[state.lang] || object.name || t('referenceLabel')} · ${fmt(object.width_mm)} × ${fmt(object.height_mm)} mm`;
}
