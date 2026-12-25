---
type: method
interface: IModeler
member: ICreateBodyFromBox2
returns: Body2
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IModeler.ICreateBodyFromBox2

Obsolete. Superseded by IModeler::CreateBodyFromBox3.

## Signature

```csharp
Body2 ICreateBodyFromBox2(ref System.Double BoxDimArray)
```

## Parameters

- `BoxDimArray` (System.Double): Array of 9 doubles (see Remarks)

## Return Value

Body

## Remarks

The input parameter is the following array of doubles:

[ boxFaceCenter[3], boxAxis[3], boxWidth, boxLength, boxHeight ]

where:

| boxFaceCenter[3] | XYZ location that represents the center of one of the box faces. |
|---|---|
| boxAxis[3] | XYZ direction. The box will be extruded along this vector from the boxFaceCenter location, a distance of boxHeight. |
| boxWidth | Box width. If boxAxis is parallel to the Z axis (0,0,1), then this value represents the dimension that is parallel to the X-axis; otherwise, the orientation is not defined. |
| boxLength | Box length. If boxAxis is parallel to the Z axis (0,0,1), then this value represents the dimension that is parallel to the Y axis; otherwise, the orientation is not defined. |
| boxHeight | Height to extrude along the boxAxis direction. If boxHeight is 0, a sheet body will be created of dimension boxWidth x boxLength and whose normal is defined by boxAxis. |

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModeler.CreateBodiesFromSheets2`
- `IModeler.CreateBodyFromBox`
- `IModeler.CreateBodyFromCone`
- `IModeler.CreateBodyFromCyl`
- `IModeler.CreateBodyFromFaces2`
- `IModeler.CreateBrepBody3`
- `IModeler.CreateExtrudedBody`
- `IModeler.CreateSweptBody`
- `IModeler.CreateToroidalSurface`
- `IModeler.CreateWireBody`
- `IModeler.ICreateBodiesFromSheets2`
- `IModeler.ICreateBodyFromCone2`
- `IModeler.ICreateBodyFromCyl2`
- `IModeler.ICreateBodyFromFaces3`
- `IModeler.ICreateBrepBody3`
- `IModeler.ICreateToroidalSurface`
- `IModeler.ICreateWireBody`
