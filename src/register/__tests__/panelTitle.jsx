import React from 'react';
import {render} from '@testing-library/react';
import {addons, types, useParameter} from 'storybook/manager-api';
import {register} from '../function';

jest.mock('storybook/manager-api', () => ({
  addons: {
    register: (id, callback) => callback({}),
    add: jest.fn()
  },
  types: {PANEL: 'panel', TOOL: 'tool'},
  useParameter: jest.fn()
}));

jest.mock('../rootAttributePanel', () => () => null);

describe('Root attribute panel title', () => {
  let PanelTitle;
  let parameters;

  beforeAll(() => {
    useParameter.mockImplementation((key) => parameters[key]);
    register();
    const [, panel] = addons.add.mock.calls.find(([, addon]) => addon.type === types.PANEL);
    PanelTitle = typeof panel.title === 'function' ? panel.title : () => panel.title;
  });

  test.each([{}, {title: ''}, {title: ' \t '}, {title: null}, {title: 42}, {title: {}}])(
    'uses the default title for %j',
    (params) => {
      parameters = {rootAttribute: params};
      const {container} = render(<PanelTitle />);
      expect(container.textContent).toBe('Root attribute');
    }
  );

  test('updates the title when switching stories and resets it when parameters are absent', () => {
    parameters = {rootAttribute: {title: 'Theme'}};
    const {container, rerender} = render(<PanelTitle />);
    expect(container.textContent).toBe('Theme');

    parameters = {rootAttribute: {title: 'Font size'}};
    rerender(<PanelTitle />);
    expect(container.textContent).toBe('Font size');

    parameters = {};
    rerender(<PanelTitle />);
    expect(container.textContent).toBe('Root attribute');
  });
});
