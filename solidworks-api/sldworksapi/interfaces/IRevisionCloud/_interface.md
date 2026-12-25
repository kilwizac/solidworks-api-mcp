---
type: interface
interface: IRevisionCloud
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [dimensions]
---

# IRevisionCloud

Allows access to a revision cloud annotation.

## Remarks

To create a revision cloud in a drawing document, call:
1. IDrawingDoc::InsertRevisionCloud or IDrawingDoc::IInsertRevisionCloud.
2. IRevisionCloud::GetAnnotation or IRevisionCloud::IGetAnnotation to get the annotation object for the revision cloud.
3. IAnnotation::SetPosition to set the revision cloud position point on the drawing. If you eliminate this step, the revision cloud is rendered starting at the drawing origin of x=0, y=0, z=0. Set the revision cloud position point as follows:
   | For revision cloud shape... | Set the revision cloud position point to... |
   |---|---|
   | Ellipse | The center of the revision cloud. |
   | Rectangle | A corner of the revision cloud. |
   | Polygon | One of the points on the revision cloud. |
   | Freehand | One of the points on the revision cloud. |
4. IRevisionCloud::ArcRadius to set the arc radius of the revision cloud.
5. IRevisionCloud::SetPathPointAtIndex one or more times with Index = -1 to create points on the revision cloud as follows:
   | For revision cloud shape... | Call IRevisionCloud::SetPathPointAtIndex... |
   |---|---|
   | Ellipse | Once, specifying the coordinates of a corner of the ellipse-inscribed rectangle. |
   | Rectangle | Once, specifying the coordinates of a corner opposite the revision cloud position point. |
   | Polygon | (Number of polygon sides + 1) times, such that the first and last points coincide with the revision cloud position point. |
   | Freehand | Indefinite number of times, such that the first and last points coincide with the revision cloud position point. |
6. IRevisionCloud::Finalize to close the revision cloud path. Once the revision cloud path is closed, you can no longer add points to it.
7. IRevisionCloud::SetPathPointAtIndex to modify the position of an existing point on the revision cloud.

## Availability

Listed as new in SOLIDWORKS 2013 SP0 by the release notes.

## Examples

- [Insert Revision Cloud into a Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Revision_Cloud_into_Drawing_Example_VB.htm)
- [Insert Revision Cloud into a Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Revision_Cloud_into_Drawing_Example_VBNET.htm)
- [Insert Revision Cloud into a Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Revision_Cloud_into_Drawing_Example_CSharp.htm)

## Accessors

- `IDrawingDoc.InsertRevisionCloud`
- `IDrawingDoc.IInsertRevisionCloud`
- `IRevisionCloud.GetNext`
- `IRevisionCloud.IGetNext`
- `IView.GetFirstRevisionCloud`
- `IView.IGetFirstRevisionCloud`
- `IView.GetRevisionClouds`
- `IView.IGetRevisionClouds`
