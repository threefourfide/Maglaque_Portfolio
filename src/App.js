import './App.css';
import React, { Component } from 'react';
import "@fontsource/poppins";
import "@fontsource/poppins/400.css"; 
import "@fontsource/poppins/400-italic.css"; 

function App() {
  return (
    <>
    <div class="maincard">
      <div class="contents">
        <h1>FIDELIS MAGLAQUE</h1>
      </div>
      <div class="contents2">
        <p>BSIT | National University - MOA</p>
      </div>
      <div class="box1">
        <div class="b1con">
          <p>About Me</p>
        </div>
        <div class="b1txt">
          <p>
            <b>꩜</b> 22 | 4th Year Student<br/>
            <b>꩜</b> Coffee Consumer<br/>
          <b>꩜</b> I am the happiest when creating^^<br/>
          <b>꩜</b> Choosing art in Tech<br/></p>
        </div>
      </div>

      <div class="box2">
        <div class="b2con">
          <p>Skills</p>
        </div>
        <div class="b2txt">
          <p>
            <b>꩜</b> Drawing (Both Traditional & Digital)<br/>
            <b>꩜</b> Web & App Concept Design (UI/UX)<br/>
            <b>꩜</b> Video Editor<br/>
            <b>꩜</b> Poster Editor<br/>
          </p>
        </div>
      </div>

      <div class="box3">
        <div class="b3con">
          <p>Aspire To Learn</p>
        </div>
        <div class="b3txt">
          <p>
            <b>꩜</b> Advanced CSS<br/>
            <b>꩜</b> Advanced Figma<br/>
            <b>꩜</b> Blender<br/>
            <b>꩜</b> Professional Video Editing<br/>
          </p>
        </div>
      </div>

      <div class="box4">
        <img src="/img/ok.jpg"/>
        <div class="nname">
          <p>NICKNAME:</p>
        </div>
        <div class="name">
          <p>Elle</p>
        </div>
      </div>
    </div>
    </>
  );
}

export default App;
