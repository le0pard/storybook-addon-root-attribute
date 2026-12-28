import React from 'react';
import RootAttributePanel from './rootAttributePanel';
import {addons, types, useParameter} from 'storybook/manager-api';
import {ADDON_ID, PANEL_ID, PARAM_KEY} from './constants';

const PanelTitle = () => {
  const title = useParameter(PARAM_KEY)?.title;
  return typeof title === 'string' && title.trim() ? title : 'Root attribute';
};

export const register = () => {
  addons.register(ADDON_ID, (api) => {
    addons.add(PANEL_ID, {
      type: types.TOOL,
      title: '',
      match: ({viewMode, storyId}) => {
        const params = api.getParameters(storyId, PARAM_KEY);
        if (params && !!params.tooltip) {
          return viewMode === 'story';
        }

        return false;
      },
      render: () => (
        <RootAttributePanel isToolbar={true} key={PANEL_ID} api={api} />
      )
    });

    addons.add(PANEL_ID, {
      type: types.PANEL,
      title: PanelTitle,
      render: ({active}) => (
        <RootAttributePanel key={PANEL_ID} api={api} active={active} />
      )
    });
  });
};
