import test from 'node:test';
import assert from 'node:assert/strict';
import storyUtils from '../assets/story-utils.js';

const {
  computeStageScale,
  splitSentences,
  pickLocalized,
  buildChapterTimeline,
  clampIndex,
  computeNextStep,
  computeDuckGain
} = storyUtils;

test('computeStageScale fits 16:9 stage cleanly across projector viewports', () => {
  const fhd = computeStageScale(1920, 1080, 'fit');
  assert.equal(fhd.scale, 1);
  assert.equal(fhd.width, 1920);
  assert.equal(fhd.height, 1080);
  assert.equal(fhd.letterboxed, false);

  const hd = computeStageScale(1280, 720, 'fit');
  assert.ok(Math.abs(hd.scale - 2 / 3) < 0.001);
  assert.equal(hd.width, 1280);
  assert.equal(hd.height, 720);

  const xga = computeStageScale(1024, 768, 'fit');
  assert.ok(Math.abs(xga.scale - 1024 / 1920) < 0.001);
  assert.equal(xga.letterboxed, true);
  assert.ok(xga.height <= 768);

  const fill = computeStageScale(1024, 768, 'fill');
  assert.ok(fill.scale > xga.scale);
});

test('splitSentences splits English and Hindi sentences while preserving abbreviations', () => {
  const en = splitSentences('Welcome! Dr. Rajendra Prasad and P. T. Usha inspired students. Let us begin.');
  assert.deepEqual(en, [
    'Welcome!',
    'Dr. Rajendra Prasad and P. T. Usha inspired students.',
    'Let us begin.'
  ]);

  const hi = splitSentences('नमस्ते! भारत विविध संस्कृतियों का देश है। आइए शुरुआत करें।');
  assert.deepEqual(hi, [
    'नमस्ते!',
    'भारत विविध संस्कृतियों का देश है।',
    'आइए शुरुआत करें।'
  ]);
});

test('pickLocalized handles [en, hi, regional] tuples and fallbacks', () => {
  const tuple = ['English text', 'हिन्दी पाठ', 'मराठी मजकूर'];
  assert.equal(pickLocalized(tuple, 'en'), 'English text');
  assert.equal(pickLocalized(tuple, 'hi'), 'हिन्दी पाठ');
  assert.equal(pickLocalized(tuple, 'regional'), 'मराठी मजकूर');
  assert.equal(pickLocalized('Plain string', 'hi'), 'Plain string');
});

test('buildChapterTimeline expands poems, prose sentences, and handover cues', () => {
  const chapter = {
    id: 1,
    title: ['Beginning', 'शुरुआत', 'सुरुवात'],
    handover: ['Now meet Student 2.', 'अब विद्यार्थी २ आएँगे।', 'आता विद्यार्थी २ येतील.'],
    scenes: [
      {
        layout: 'opening-panorama',
        mediaId: 'hero',
        title: ['Scene 1', 'दृश्य १', 'प्रसंग १'],
        poem: ['Line one\nLine two', 'पंक्ति एक\nपंक्ति दो', 'ओळ १\nओळ २'],
        text: ['First sentence. Second sentence.', 'पहला वाक्य। दूसरा वाक्य।', 'पहिले वाक्य. दुसरे वाक्य.']
      }
    ]
  };

  const timeline = buildChapterTimeline(chapter, 'en');
  assert.equal(timeline.length, 5);
  assert.equal(timeline[0].isPoem, true);
  assert.equal(timeline[0].isSceneStart, true);
  assert.equal(timeline[1].isPoem, true);
  assert.equal(timeline[2].isPoem, false);
  assert.equal(timeline[4].isHandover, true);
});

test('computeNextStep and clampIndex handle chapter boundaries safely', () => {
  assert.equal(clampIndex(-3, 5), 0);
  assert.equal(clampIndex(99, 5), 4);
  assert.deepEqual(computeNextStep(0, 5, -1), { type: 'prev-chapter', index: 0 });
  assert.deepEqual(computeNextStep(2, 5, 1), { type: 'same-chapter', index: 3 });
  assert.deepEqual(computeNextStep(4, 5, 1), { type: 'next-chapter', index: 4 });
});

test('computeDuckGain reduces music volume during narration when auto-duck is enabled', () => {
  const normal = computeDuckGain(0.5, false, true);
  const ducked = computeDuckGain(0.5, true, true);
  const unducked = computeDuckGain(0.5, true, false);
  assert.ok(ducked < normal);
  assert.equal(unducked, normal);
});
