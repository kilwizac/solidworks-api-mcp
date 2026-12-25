---
type: interface
interface: ISketchContour
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [sketches]
---

# ISketchContour

Provides access to sketch contours.

## Remarks

Sketch contours are a collection of end-point connected sketch segments that might, or might not, form a face depending on whether the sketch segments form a closed area.

## Examples

- [Get Sketch Contours (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Contours_Example_VB.htm)
- [Create Extrude Feature Using Sketch Contours (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_CSharp.htm)
- [Create Extrude Feature Using Sketch Contours (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_VBNET.htm)
- [Create Extrude Feature Using Sketch Contours (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_VB.htm)

## Accessors

- `IExtrudeFeatureData2.Contours`
- `IExtrudeFeatureData2.IGetContours`
- `IRevolveFeatureData2.Contours`
- `IRevolveFeatureData2.IGetContours`
- `ISketch.GetSketchContours`
- `ISketch.IGetSketchContours`
- `ISplitLineFeatureData.Contours`
- `ISplitLineFeatureData.IGetContours`
