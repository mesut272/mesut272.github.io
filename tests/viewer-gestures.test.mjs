import test from 'node:test';
import assert from 'node:assert/strict';
import {gestureAction, clampPan} from '../image-viewer.mjs';
test('zoomed gestures pan rather than navigate or dismiss',()=>{assert.equal(gestureAction(180,150,2),'pan')});
test('normal horizontal swipe navigates, downward dismisses, tiny moves settle',()=>{assert.equal(gestureAction(-90,12,1),'next');assert.equal(gestureAction(90,12,1),'previous');assert.equal(gestureAction(10,115,1),'close');assert.equal(gestureAction(10,10,1),'settle')});
test('pan cannot lose image outside its zoomed bounds',()=>{assert.equal(clampPan(400,300,2),150);assert.equal(clampPan(-400,300,2),-150);assert.equal(clampPan(20,300,1),0)});
