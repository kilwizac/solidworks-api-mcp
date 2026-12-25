---
type: interface
interface: ISketchRegion
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches]
---

# ISketchRegion

Provides access to sketch regions.

## Remarks

Sketch regions are white space on a sketch bordered by sketch entities or portions of sketch entities basically forming a face.

A centerline within a sketch creates sketch regions inside that sketch.

## Examples

- [Determine If Sketch Contour or Sketch Region (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Determine_if_Sketch_Contour_or_Sketch_Region_Example_VB.htm)
- [Get Sketch Regions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Regions_Example_VB.htm)
- [Get Sketch Regions (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Regions_Example_VBNET.htm)
- [Get Sketch Regions (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Regions_Example_CSharp.htm)

## Accessors

- `IExtrudeFeatureData2.Contours`
- `IExtrudeFeatureData2.IGetContours`
- `IRevolveFeatureData2.Contours`
- `IRevolveFeatureData2.IGetContours`
- `ISketch.GetSketchRegions`
- `ISketch.IGetSketchRegions`
- `ISplitLineFeatureData.Contours`
- `ISplitLineFeatureData.IGetContours`
