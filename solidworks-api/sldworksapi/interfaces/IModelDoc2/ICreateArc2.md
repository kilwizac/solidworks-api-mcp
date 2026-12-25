---
type: method
interface: IModelDoc2
member: ICreateArc2
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, documents, ui]
---

# IModelDoc2.ICreateArc2

Creates an arc based on a center point, a start, an end point, and a direction.

## Signature

```csharp
SketchSegment ICreateArc2(System.Double XC, System.Double YC, System.Double Zc, System.Double Xp1, System.Double Yp1, System.Double Zp1, System.Double Xp2, System.Double Yp2, System.Double Zp2, System.Int16 Direction)
```

## Parameters

- `XC` (System.Double): X value of the circle center point in meters
- `YC` (System.Double): Y value of the circle center point in meters
- `Zc` (System.Double): Z value of the circle center point in meters
- `Xp1` (System.Double): X value of the start point of the arc in meters
- `Yp1` (System.Double): Y value of the start point of the arc in meters
- `Zp1` (System.Double): Z value of the start point of the arc in meters
- `Xp2` (System.Double): X value of the end point of the arc in meters
- `Yp2` (System.Double): Y value of the end point of the arc in meters
- `Zp2` (System.Double): Z value of the end point of the arc in meters
- `Direction` (System.Int16):

  - +1: Go from the start point to the end point in a counter-clockwise direction
  - -1: Go from the start point to the end point in a clockwise direction

## Return Value

This method creates a partial arc in the active 2D sketch. If a sketch is not active, then a new sketch is created. You can check for an active sketch using IModelDoc2::GetActiveSketch2 or IModelDoc2::IGetActiveSketch2.

For COM applications, the object pointer returned from this method can be used to call any APIs on the ISketchSegment interface. The underlying ISketchArc object can be obtained using QueryInterface on the returned ISketchSegment object.

OLE applications can define a new ISketchSegment or ISketchArc object using the returned Dispatch pointer. Visual Basic applications interpret the pointer for you automatically, so you can use the returned object to call ISketchSegment or ISketchArc functions.

IModelDoc2::SetAddToDB and IModelDoc2::SetDisplayWhenAdded increase performance during entity creation by adding entities directly to the SOLIDWORKS database.

- IModelDoc2::SetAddToDB also avoids some of the peculiarities involved with creating entities via the user interface, such as inferencing, automatic relations, and snapping to the grid. Adding entities directly to the database also increases the performance of this API. When you are done creating entities, it is important to call IModelDoc2::SetAddToDB(false), to restore SOLIDWORKS to its normal operating mode.
- This method also works with IModelDoc2::SetDisplayWhenAdded. If you have called IModelDoc2::SetAddToDB(True), additional performance can be gained by calling IModelDoc2::SetDisplayWhenAdded(false) to disable immediate display of entities as they are added to the database. When you are done creating all of your sketch entities, you must redraw your document window (see IModelDoc2::GraphicsRedraw2) to see the entities that you added. You should also restore the original display settings by calling IModelDoc2::SetDisplayWhenAdded(True).

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IModelDoc2.CreateArc2`
- `IModelDoc2.Create3PointArc`
- `IModelDoc2.CreateArcByCenter`
- `IModelDoc2.CreateTangentArc2`
