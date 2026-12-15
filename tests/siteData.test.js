import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { projects, services, links } from '../src/siteData.js';

const https = value => new URL(value).protocol === 'https:';

test('the catalog retains twelve unique projects and five case studies', () => {
  assert.equal(projects.length, 12);
  assert.equal(new Set(projects.map(project => project.id)).size, projects.length);
  assert.deepEqual(projects.filter(project => project.study).map(project => project.id),
    ['mira-flowers', 'milo', 'pandora-the-forbidden-gift', 'invoice-quote-studio', 'category-dashboard']);
});

test('project and contact destinations are HTTPS', () => {
  for (const project of projects) {
    assert.ok(project.id === 'milo' ? project.code === null : https(project.code));
    assert.ok(project.demo === null || https(project.demo));
    assert.ok(!project.download || https(project.download));
    assert.ok(!project.pullRequest || https(project.pullRequest));
    assert.ok(project.title && project.summary && project.stack.length >= 2);
    assert.ok(['Websites', 'Dashboards', 'Automation', 'Games', 'Assistive apps', 'Open source'].includes(project.category));
  }
  assert.deepEqual(links, {
    github: 'https://github.com/givi588',
    linkedin: 'https://www.linkedin.com/in/givi-pruidze-43929944a/',
    inquiry: 'https://github.com/givi588/givi588/issues/new?template=project-inquiry.yml',
  });
  assert.ok(Object.values(links).every(https));
});

test('featured projects point to their verified deployments and have local screenshots', () => {
  for (const project of projects.filter(project => project.study)) {
    if (project.id === 'milo') {
      assert.equal(project.demo, null);
      assert.equal(project.code, null);
      assert.equal(project.download, undefined);
      assert.equal(project.study.image, undefined);
      assert.deepEqual(project.study.sections.map(section => section.title), [
        'Accessibility and interaction', 'Technical architecture', 'Georgian speech on Android', 'Testing and next steps',
      ]);
      assert.ok(project.study.sections.every(section => section.text.length > 0));
      assert.ok(project.study.challenge && project.study.contribution && project.study.result && project.study.features.length);
      continue;
    }
    if (project.id === 'pandora-the-forbidden-gift') {
      assert.equal(project.demo, null);
      assert.equal(project.download, 'https://github.com/givi588/pandora-the-forbidden-gift/releases/download/v1.0.1/Pandora-The-Forbidden-Gift-v1.0.1-Windows.zip');
    } else {
      assert.equal(project.demo, 'https://givi588.github.io/' + project.id + '/');
    }
    const { image, alt, challenge, contribution, result, features } = project.study;
    assert.ok(alt && challenge && contribution && result && features.length);
    assert.ok(existsSync(new URL('../public/projects/' + image + (image.includes('.') ? '' : '.webp'), import.meta.url)));
  }
  assert.ok(existsSync(new URL('../public/projects/mira-home.webp', import.meta.url)));
});

test('the two Python command-line projects are source-only', () => {
  const automation = projects.filter(project => project.category === 'Automation');
  assert.equal(automation.length, 2);
  assert.ok(automation.every(project => project.demo === null && project.stack.includes('Python')));
});

test('merged open-source contributions link to their upstream pull requests', () => {
  const contributions = projects.filter(project => project.category === 'Open source');
  assert.equal(contributions.length, 3);
  assert.deepEqual(contributions.map(project => project.pullRequest), [
    'https://github.com/Disciplr-Org/Disciplr-backend/pull/1880',
    'https://github.com/Primex-tech-labs/Educhain-Academy/pull/22',
    'https://github.com/Muneer320/klicky/pull/282',
  ]);
  assert.ok(contributions.every(project => project.demo === null));
});

test('services have unique titles and descriptions', () => {
  assert.equal(new Set(services.map(service => service.title)).size, 3);
  assert.ok(services.every(service => service.description && service.detail));
});
