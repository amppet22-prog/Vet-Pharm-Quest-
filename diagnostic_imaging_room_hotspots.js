/* Vet Pharm Quest — Diagnostic Imaging room hotspots
 * Generated asset kit for the approved Diagnostic Imaging background.
 * Coordinates match diagnostic_imaging_room_background.png (1828 x 860).
 * Convert the percentage values directly to CSS percentages if preferred.
 */
window.VPQ_DIAGNOSTIC_IMAGING_ROOM = {
  image: 'diagnostic_imaging_room_background.png',
  canvas: { width: 1828, height: 860 },
  hotspots: [
    { id:'modality_selector', label:'Imaging Modalities', x:198, y:97, w:382, h:136, action:'imagingModalities' },
    { id:'xray_machine', label:'X-Ray', x:178, y:240, w:391, h:454, action:'xrayRoom' },
    { id:'positioning_aids', label:'Positioning Aids', x:529, y:271, w:208, h:415, action:'positioningAids' },
    { id:'ultrasound', label:'Ultrasound', x:764, y:281, w:205, h:401, action:'ultrasoundRoom' },
    { id:'ct_scanner', label:'CT Scanner', x:995, y:250, w:318, h:465, action:'crossSectionalRoom' },
    { id:'shielded_control_area', label:'Shielded Control Area', x:1296, y:220, w:462, h:476, action:'readingWorkflow' },
    { id:'reading_desk', label:'Reading Desk', x:1361, y:408, w:249, h:242, action:'readingDesk' },
    { id:'radiation_safety', label:'Radiation Safety', x:32, y:166, w:117, h:381, action:'radiationSafety' }
  ]
};
