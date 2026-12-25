---
type: method
interface: IView
member: GetCenterLineSketch
returns: Sketch
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, sketches, ui]
---

# IView.GetCenterLineSketch

Gets the sketch that contains all of the centerline information for this view.

## Signature

```csharp
Sketch GetCenterLineSketch()
```

## Return Value

Sketch

## Remarks

All of the centerlines for a drawing view are stored on a sketch. This method returns that sketch. You can get information about the sketch entities, including the centerlines, in the sketch.

This method allows you to access properties of individual centerlines. DXF translation may use this method to get the centerline information in a SOLIDWORKS drawing.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IView.GetFirstCenterLine`
