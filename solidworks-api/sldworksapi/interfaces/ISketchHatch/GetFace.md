---
type: method
interface: ISketchHatch
member: GetFace
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [geometry, sketches]
---

# ISketchHatch.GetFace

Gets the face associated with this sketch hatch.

## Signature

```csharp
System.Object GetFace()
```

## Return Value

Face associated with the sketch hatch or null if the operation fails

## Remarks

This method returns the face in the space of the sketch or drawing view. You should not select the returned face. Only use the returned face for getting the geometry of the sketch hatch: loops, edges, equations for the edges, and so on. Do not hold on to the pointer to the face after it is used as the face is transient.

## Availability

SOLIDWORKS 2000 SP0 and later

## Examples

- [ISketchHatch](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketchHatch.html)

## See Also

- `ISketchHatch.IGetFace2`
