---
type: method
interface: IModelDoc2
member: ICreateLine2
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.ICreateLine2

Creates a sketch line in the currently active 2D or 3D sketch.

## Signature

```csharp
SketchSegment ICreateLine2(System.Double P1x, System.Double P1y, System.Double P1z, System.Double P2x, System.Double P2y, System.Double P2z)
```

## Parameters

- `P1x` (System.Double): X value of the line start point
- `P1y` (System.Double): Y value of the line start point
- `P1z` (System.Double): Z value of the line start point
- `P2x` (System.Double): X value of the line end point
- `P2y` (System.Double): Y value of the line end point
- `P2z` (System.Double): Z value of the line end point

## Return Value

Newly created ISketchSegment object; if the operation fails, then NULL is returned

## Remarks

If a sketch is not active, then the line is not created and NULL is returned. You can check for an active sketch using IModelDoc2::GetActiveSketch2 or IModelDoc2::IGetActiveSketch2.

For COM applications, the underlying ISketchLine object can be obtained using QueryInterface on the ISketchSegment object returned. C++ Dispatch applications can define a new ISketchLine or ISketchSegment object that uses this Dispatch pointer. Visual Basic applications interpret the pointer for you automatically so you can use the returned object to call ISketchSegment or ISketchLine functions.

IModelDoc2::SetAddToDB and IModelDoc2::SetDisplayWhenAdded increase performance during entity creation by adding entities directly to the SOLIDWORKS database. IModelDoc2::SetAddToDB also avoids inferencing.

When this method is used with a drawing document, this method creates the line relative to the active drawing view, IDrawingDoc::ActiveDrawingView or IDrawingDoc::IActiveDrawingView.

## Availability

SOLIDWORKS 2001Plus FCS, Revision 10.0

## See Also

- `IModelDoc2.CreateLine2`
