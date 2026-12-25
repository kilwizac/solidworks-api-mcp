---
type: method
interface: IModeler
member: IReplaceSurfaces2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# IModeler.IReplaceSurfaces2

Replaces the surfaces of the given faces.

## Signature

```csharp
System.Boolean IReplaceSurfaces2(System.Int32 NFaces, ref Face2 FaceArray, ref Surface NewSurfArray, ref System.Int32 SenseArray, System.Double Tolerance)
```

## Parameters

- `NFaces` (System.Int32): Number of faces to have surfaces replaced
- `FaceArray` (Face2): Array of faces to have the surfaces replaced
- `NewSurfArray` (Surface): Array of surfaces to be replaced in these faces
- `SenseArray` (System.Int32): Array of the senses of each surface in NewSurfArray
- `Tolerance` (System.Double): Tolerance

## Return Value

True if operation is successful, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModeler.ReplaceSurfaces`
