import React from 'react';
import Sketch from 'react-p5';
import p5Types from 'p5';

// Placeholder shaders to make the sketch work
const vert = `
attribute vec3 aPosition;
attribute vec2 aTexCoord;
varying vec2 vTexCoord;
void main() {
  vTexCoord = aTexCoord;
  vec4 positionVec4 = vec4(aPosition, 1.0);
  positionVec4.xy = positionVec4.xy * 2.0 - 1.0;
  gl_Position = positionVec4;
}
`;

const frag = `
precision mediump float;
varying vec2 vTexCoord;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;
uniform sampler2D u_texture;

void main() {
  vec2 st = gl_FragCoord.xy/u_resolution.xy;
  vec4 texColor = texture2D(u_texture, vTexCoord);
  
  // Show original texture colors
  gl_FragColor = texColor;
}
`;

export const SamuelYanShader: React.FC = () => {
    let theShader: p5Types.Shader;
    let img: p5Types.Image | null = null;

    const setup = (p5: p5Types, canvasParentRef: Element) => {
        const mySize = Math.min(p5.windowWidth, p5.windowHeight) * 0.8;
        p5.createCanvas(mySize, mySize / 16 * 9, p5.WEBGL).parent(canvasParentRef);
        p5.noStroke();

        // Load shader
        theShader = p5.createShader(vert, frag);

        // Load image asynchronously
        p5.loadImage('/image.png', (loadedImg) => {
            img = loadedImg;
        });
    };

    const draw = (p5: p5Types) => {
        if (!theShader) return;

        p5.shader(theShader);

        theShader.setUniform("u_resolution", [p5.width, p5.height]);
        theShader.setUniform("u_time", p5.millis() / 1000.0);
        theShader.setUniform("u_frame", p5.frameCount / 1.0);
        theShader.setUniform("u_mouse", [p5.mouseX / 100.0, p5.map(p5.mouseY, 0, p5.height, p5.height, 0) / 100.0]);

        if (img) {
            theShader.setUniform("u_texture", img);
        }

        p5.rect(0, 0, p5.width, p5.height);
    };

    const windowResized = (p5: p5Types) => {
        p5.resizeCanvas(p5.windowWidth * 0.8, (p5.windowWidth * 0.8) / 16 * 9);
    };

    return <Sketch setup={setup} draw={draw} windowResized={windowResized} />;
};
