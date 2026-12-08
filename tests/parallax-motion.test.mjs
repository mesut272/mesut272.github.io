import test from 'node:test';import assert from 'node:assert/strict';
import {tiltFrame, pointerPosition} from '../parallax-demo/motion.mjs';
test('pointer coordinates stay bounded even outside the object',()=>{assert.deepEqual(pointerPosition(250,-100,{left:0,top:0,width:100,height:100}),{x:1,y:-1});assert.deepEqual(pointerPosition(50,50,{left:0,top:0,width:100,height:100}),{x:0,y:0})});
test('tilt is bounded to six degrees and depth offsets to eight pixels',()=>{const frame=tiltFrame(3,-4,true);assert.equal(frame.rx,6);assert.equal(frame.ry,6);assert.equal(frame.dx,8);assert.equal(frame.dy,-8)});
test('comparison and reduced-motion states flatten all layers',()=>{assert.deepEqual(tiltFrame(1,-1,false),tiltFrame(0,0,true));assert.equal(tiltFrame(1,-1,false).glare,0)});
