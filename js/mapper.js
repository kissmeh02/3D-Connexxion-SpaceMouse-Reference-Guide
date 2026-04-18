/**
 * Interactive button mapper — data, selection, and app profile logic.
 */

const BTN_DATA = {
  cap: {
    name: '6DoF Controller Cap', color: '#22d3ee',
    def: 'Pan \u00B7 Zoom \u00B7 Rotate in all 6 degrees of freedom',
    note: 'The heart of the SpaceMouse. Push/pull/tilt/twist to navigate. Cannot be remapped. Works in all applications.'
  },
  esc: { name: 'ESC Key', color: '#7a8fa8', def: 'Escape', note: 'Cancel current operation, exit commands, close dialogs. Can be remapped in 3DxWare.' },
  ctrl: { name: 'CTRL Key', color: '#7a8fa8', def: 'Control modifier', note: 'Use for Ctrl+Z, Ctrl+S, Ctrl+C combos. Combine with right-hand mouse for copy/paste without touching keyboard.' },
  alt: { name: 'ALT Key', color: '#7a8fa8', def: 'Alt modifier', note: 'Application shortcut combinations. In Maya: Alt+LMB = tumble, Alt+RMB = dolly.' },
  shift: { name: 'SHIFT Key', color: '#7a8fa8', def: 'Shift modifier', note: 'Multi-select, shift+click, constraint movement to axes in most apps.' },
  enter: { name: 'ENTER Key', color: '#7a8fa8', def: 'Enter / Confirm', note: 'Confirm dialogs, accept sketch constraints, end line commands. Enterprise exclusive over SpaceMouse Pro.' },
  del: { name: 'DELETE Key', color: '#7a8fa8', def: 'Delete selected', note: 'Remove selected features, entities, or geometry without reaching for keyboard. Enterprise exclusive.' },
  space: { name: 'SPACE Bar', color: '#7a8fa8', def: 'Space key', note: 'In many apps: accept/confirm. In Blender: play/pause. In SketchUp: selection tool. Enterprise exclusive.' },
  tab: { name: 'TAB Key', color: '#7a8fa8', def: 'Tab key', note: 'Cycle through tools, navigate dialog fields. In Blender: toggle edit/object mode. Enterprise exclusive.' },
  cv1: { name: 'CustomView 1', color: '#f97316', def: 'Short press: Recall custom view 1', note: 'Long press: Save current viewport as CV1 (hold until OSD confirms). Enterprise exclusive \u2014 not on SpaceMouse Pro.' },
  cv2: { name: 'CustomView 2', color: '#f97316', def: 'Short press: Recall custom view 2', note: 'Long press: Save current viewport as CV2. Save your second most-used inspection angle here.' },
  cv3: { name: 'CustomView 3', color: '#f97316', def: 'Short press: Recall custom view 3', note: 'Long press: Save current viewport as CV3. Enterprise exclusive \u2014 gives you 13 total accessible views.' },
  rot: { name: 'Rotation Toggle', color: '#10b981', def: 'Lock/unlock all rotation axes (Rx, Ry, Rz)', note: 'LED indicator turns on when active. In locked state: only X, Y, Z translation remains. Essential for 2D sketch/drawing mode.' },
  qv1: { name: 'QuickView 1', color: '#8b5cf6', def: 'Short: Front View | Long-press: Back View', note: 'Both assignments fully reprogrammable in 3DxWare.' },
  qv2: { name: 'QuickView 2', color: '#8b5cf6', def: 'Short: Right View | Long-press: Left View', note: 'Both assignments fully reprogrammable.' },
  qv3: { name: 'QuickView 3', color: '#8b5cf6', def: 'Short: Top View | Long-press: Bottom View', note: 'Both assignments fully reprogrammable.' },
  qv4: { name: 'QuickView 4', color: '#8b5cf6', def: 'Short: Isometric View | Long-press: Custom', note: 'Long-press typically set to a second isometric variant or perspective.' },
  qv5: { name: 'QuickView 5', color: '#8b5cf6', def: 'Short: Perspective | Long-press: Custom', note: 'Configure long-press to a specialized view for your workflow.' },
  fit: { name: 'FIT Button', color: '#eab308', def: 'Fit model to screen center at full scale', note: 'Your panic button \u2014 press any time you lose the model. Never lose sight of your work.' },
  menu: { name: 'MENU Button', color: '#eab308', def: 'Open 3DxWare Settings panel directly', note: 'Select device from flyout, configure app-specific buttons. In Rhino: remap to !_SpaceMouse Popup_Menu.' },
  f1to4: { name: 'F1 \u2013 F4 (Row 1)', color: '#22d3ee', def: 'Top row of 12 intelligent function keys', note: 'Context-sensitive \u2014 auto-update when switching apps or environments. LCD tiles above show current assignments.' },
  f5to8: { name: 'F5 \u2013 F8 (Row 2)', color: '#22d3ee', def: 'Middle row of 12 intelligent function keys', note: 'Same automatic context-switching. Fully customizable per app and environment in 3DxWare.' },
  f9to12: { name: 'F9 \u2013 F12 (Row 3)', color: '#22d3ee', def: 'Bottom row of 12 intelligent function keys', note: 'Record macros and assign to any function key. Macros execute keystroke sequences on a single button press.' }
};

const APP_PROFILES = {
  solidworks: {
    cap: 'Object Mode. Model mirrors cap movement.',
    esc: 'Escape from active SOLIDWORKS command.',
    ctrl: 'Ctrl+Z (undo), Ctrl+S (save) \u2014 use constantly.',
    alt: 'Alt+drag for rotate in older SW versions.',
    shift: 'Multi-select in Feature Manager tree.',
    enter: 'Confirm dimension values, accept mates.',
    del: 'Delete selected feature/entity from tree.',
    space: 'Space bar \u2014 opens View Selector dialog in SW.',
    tab: 'Navigate between dimension input fields.',
    cv1: 'Save Isometric inspection view.',
    cv2: 'Save Front/Back comparison view.',
    cv3: 'Save customer-facing presentation view.',
    rot: 'Activate when entering 2D sketch \u2014 locks rotation to pan/zoom sketch plane only.',
    qv1: 'Front View (short) / Back View (long). Essential for part alignment checks.',
    qv2: 'Right Side (short) / Left Side (long).',
    qv3: 'Top (short) / Bottom (long).',
    qv4: 'Isometric (short) / Dimetric (long).',
    qv5: 'Perspective (short) / section view (custom long).',
    fit: 'Critical \u2014 press when model goes off-screen during complex feature creation.',
    menu: 'Open 3DxWare to switch Part/Assembly/Drawing profiles.',
    f1to4: 'SW Part: F1=Sketch, F2=Extrude Boss, F3=Extrude Cut, F4=Fillet',
    f5to8: 'SW Part: F5=Chamfer, F6=Measure, F7=Rebuild, F8=Save',
    f9to12: 'SW Part: F9=Section View, F10=Hide/Show, F11=Rotate View, F12=Zoom Window'
  },
  inventor: {
    cap: 'Object Mode. Standard CAD navigation.',
    ctrl: 'Ctrl+Z undo, Ctrl+S save.',
    enter: 'Accept sketch constraint or dialog value.',
    del: 'Delete selected feature.',
    cv1: 'Home view (isometric).',
    cv2: 'Front elevation.',
    cv3: 'Custom assembly view.',
    rot: 'Lock for 2D sketch environments.',
    fit: 'Home View equivalent \u2014 resets to isometric.',
    f1to4: 'Inventor Part: F1=2D Sketch, F2=Extrude, F3=Revolve, F4=Hole',
    f5to8: 'F5=Fillet, F6=Shell, F7=Measure, F8=iProperties',
    f9to12: 'F9=Section, F10=Home View, F11=Update, F12=Save'
  },
  fusion: {
    cap: 'Object Mode. SDK v4.0 on Windows, v3.0 on macOS.',
    rot: 'Lock Horizon \u2014 essential for section analysis plane navigation.',
    cv1: 'Design home view.',
    cv2: 'Simulation load view.',
    cv3: 'Presentation rendering angle.',
    f1to4: 'Design: F1=Sketch, F2=Extrude, F3=Revolve, F4=Fillet',
    f5to8: 'F5=Component, F6=Joint, F7=Inspect, F8=Section Analysis',
    f9to12: 'F9=Render mode, F10=Home, F11=Undo, F12=Save'
  },
  autocad: {
    cap: '2D: disable Rotation. 3D: full 6DoF.',
    rot: '2D Drafting: always activate Rotation Toggle \u2014 only pan/zoom useful.',
    f1to4: '3D: F1=Line, F2=Polyline, F3=Circle, F4=Trim',
    f5to8: 'F5=Extend, F6=Offset, F7=Array, F8=Extrude',
    f9to12: 'F9=Union, F10=Subtract, F11=Zoom Extents, F12=Save'
  },
  blender: {
    cap: 'Excellent in Blender \u2014 full 6DoF navigation. All settings via Blender Prefs \u2192 Input \u2192 NDOF.',
    rot: 'Not available via 3DxWare in Blender. Use Blender internal NDOF button for equivalent.',
    f1to4: 'Blender NDOF: Btn1=NDOF Menu, Btn2=View All, Btn3=Persp/Ortho, Btn4=Front',
    f5to8: 'Btn5=Right, Btn6=Top, Btn7=Camera, Btn8=Frame Selected',
    f9to12: 'Note: F9-F12 must be mapped inside Blender Preferences \u2014 NOT in 3DxWare for Blender.'
  },
  maya: {
    cap: 'Camera Mode recommended for DCC work.',
    ctrl: 'Ctrl+Z undo. Essential \u2014 remap to thumb-accessible position.',
    f1to4: 'Modeling: F1=Select(Q), F2=Move(W), F3=Rotate(E), F4=Scale(R)',
    f5to8: 'F5=Extrude Face, F6=Bevel, F7=Bridge, F8=Combine',
    f9to12: 'F9=Vertex Mode, F10=Edge Mode, F11=Face Mode, F12=Isolate'
  },
  cinema4d: {
    cap: 'Best automatic center of rotation in any DCC app. Camera Mode for film work.',
    f1to4: 'C4D: F1=Live Select, F2=Move(E), F3=Rotate(R), F4=Scale(T)',
    f5to8: 'F5=Extrude, F6=Knife(K), F7=Loop Cut, F8=Bevel',
    f9to12: 'F9=Set Keyframe, F10=Object Properties, F11=Render View, F12=Save'
  },
  unreal: {
    cap: 'Camera Mode \u2014 essential for UE5. You are the camera moving through the level.',
    cv1: 'Default UE5 editor camera position.',
    cv2: 'Key camera angle for cinematic shot.',
    cv3: 'Top-down level overview.',
    f1to4: 'F1=Select, F2=Translate(W), F3=Rotate(E), F4=Scale(R)',
    f5to8: 'F5=Focus(F), F6=Play(Alt+P), F7=Build All, F8=Blueprint',
    f9to12: 'F9=Stats, F10=Wireframe, F11=Lit View, F12=Save All'
  },
  '3dsmax': {
    cap: 'Object Mode. Multi-viewport aware navigation.',
    f1to4: '3dsMax: F1=Select(Q), F2=Move(W), F3=Rotate(E), F4=Scale(R)',
    f5to8: 'F5=Editable Poly, F6=Extrude, F7=Material Editor(M), F8=Render(Shift+Q)',
    f9to12: 'F9=Isolate(Alt+Q), F10=Unhide All, F11=Zoom Extents, F12=Save'
  },
  catia: {
    cap: 'Object Mode. Workbench-aware button switching.',
    ctrl: 'Ctrl+Z undo, Ctrl+S save \u2014 same as SOLIDWORKS muscle memory.',
    rot: 'Lock for 2D Sketcher workbench.',
    f1to4: 'Part Design: F1=Sketch, F2=Pad, F3=Pocket, F4=Shaft',
    f5to8: 'F5=Edge Fillet, F6=Draft Angle, F7=Measure, F8=Update',
    f9to12: 'F9=Hide/Show, F10=Normal View, F11=Isometric, F12=Save'
  },
  creo: {
    cap: 'Object Mode. Environment switching across Part/Assembly/Drawing.',
    rot: 'Lock for 2D sketch environment.',
    f1to4: 'F1=Extrude, F2=Round, F3=Chamfer, F4=Draft',
    f5to8: 'F5=Shell, F6=Analysis, F7=Assembly, F8=Mate',
    f9to12: 'F9=Regenerate(Ctrl+G), F10=Refit, F11=Saved Views, F12=Save'
  },
  nx: {
    cap: 'Object Mode. Full NX icon support on LCD.',
    f1to4: 'F1=Sketch Task, F2=Extrude, F3=Revolve, F4=Edge Blend',
    f5to8: 'F5=Assembly, F6=Constraint, F7=Section, F8=Measure Body',
    f9to12: 'F9=Update Model, F10=Fit All, F11=Named Views, F12=Save'
  },
  zbrush: {
    cap: 'Object Mode. 6DoF transforms sculpting workflow \u2014 navigate while sculpting.',
    shift: 'Smooth brush modifier \u2014 remap to thumb-accessible position.',
    ctrl: 'Mask mode modifier. Essential for sculpting workflow.',
    rot: 'Keep off \u2014 free orbit critical for sculpting inspection.',
    f1to4: 'F1=Draw, F2=Smooth(Shift), F3=Mask(Ctrl), F4=Inflate',
    f5to8: 'F5=Clay, F6=Dam Standard, F7=Move brush, F8=Subdivide(Ctrl+D)',
    f9to12: 'F9=Lower Subdiv(Shift+D), F10=Frame(F), F11=Undo, F12=Save'
  },
  houdini: {
    cap: 'Camera Mode recommended \u2014 fly through large FX simulations.',
    f1to4: 'F1=Select(S), F2=Translate(T), F3=Rotate(R), F4=Scale(E)',
    f5to8: 'F5=PolyExtrude, F6=Group, F7=Blast, F8=Merge',
    f9to12: 'F9=Play/Pause(Space), F10=Frame All(A), F11=Wireframe, F12=Save'
  },
  rhino: {
    cap: 'Lock Horizon ON \u2014 prevents roll, essential for arch workflows.',
    menu: 'Remap to !_SpaceMouse Popup_Menu in Rhino Options for Lock Horizon/Helicopter access.',
    rot: 'Use Lock Horizon via SpaceMouse Popup menu instead.',
    f1to4: 'F1=Move, F2=Copy, F3=Rotate, F4=Scale',
    f5to8: 'F5=Trim, F6=Join, F7=ExtrudeCrv, F8=FilletEdge',
    f9to12: 'F9=Render, F10=ZoomAll, F11=4View, F12=Save'
  },
  sketchup: {
    cap: 'Camera Mode for architectural walkthroughs.',
    f1to4: 'F1=Select(Space), F2=Push/Pull(P), F3=Line(L), F4=Rectangle(R)',
    f5to8: 'F5=Move(M), F6=Rotate(Q), F7=Offset(F), F8=Follow Me',
    f9to12: 'F9=Paint Bucket(B), F10=Zoom Extents, F11=Walk(W), F12=Save'
  },
  unity: {
    cap: 'Camera Mode \u2014 Scene View flight navigation.',
    f1to4: 'F1=Move(W), F2=Rotate(E), F3=Scale(R), F4=Frame Selected(F)',
    f5to8: 'F5=Play(Ctrl+P), F6=Pause, F7=Maximize(Shift+Space), F8=Global/Local',
    f9to12: 'F9=Inspector, F10=Scene View, F11=Console, F12=Save Scene'
  }
};

let selectedBtn = null;
let selectedApp = 'solidworks';

/**
 * Select a button on the device diagram.
 * @param {string} btnId - Button identifier key from BTN_DATA
 */
function selectBtn(btnId) {
  if (selectedBtn) {
    const old = document.getElementById('btn-' + selectedBtn);
    if (old) old.classList.remove('selected');
  }

  selectedBtn = btnId;
  const el = document.getElementById('btn-' + btnId);
  if (el) el.classList.add('selected');

  const d = BTN_DATA[btnId];
  if (!d) return;

  document.getElementById('btn-info').innerHTML =
    '<div class="btn-info-name" style="color:' + d.color + '">' + d.name + '</div>' +
    '<div class="btn-info-default">' + d.def + '</div>' +
    '<div class="btn-info-note">' + d.note + '</div>';

  updateProfileDisplay();
}

/**
 * Set the active app profile in the mapper panel.
 * @param {string} app - App identifier key from APP_PROFILES
 * @param {HTMLElement} el - The clicked picker button
 */
function setAppProfile(app, el) {
  selectedApp = app;
  document.querySelectorAll('.app-pick-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  updateProfileDisplay();
}

/**
 * Update the profile display panel based on the currently selected button + app.
 */
function updateProfileDisplay() {
  const d = document.getElementById('profile-display');
  if (!selectedBtn) return;

  const profile = APP_PROFILES[selectedApp];
  if (!profile) {
    d.innerHTML = 'No profile data for this app.';
    return;
  }

  const rec = profile[selectedBtn];
  if (rec) {
    d.innerHTML =
      '<span style="color:var(--c);font-family:var(--mono);font-size:9px;text-transform:uppercase;letter-spacing:.1em">' +
      selectedApp.toUpperCase() + ' RECOMMENDATION</span><br><br>' + rec;
  } else {
    d.innerHTML =
      '<span style="color:var(--tx3);font-size:11px">Standard use \u2014 default assignment works well for ' +
      selectedApp + '. Customize in 3DxWare if needed.</span>';
  }
}
