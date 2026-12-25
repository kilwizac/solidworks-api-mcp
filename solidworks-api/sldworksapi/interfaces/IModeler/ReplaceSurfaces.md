---
type: method
interface: IModeler
member: ReplaceSurfaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IModeler.ReplaceSurfaces

Replaces the surfaces of the given faces.

## Signature

```csharp
System.Boolean ReplaceSurfaces(System.Int32 NFaces, System.Object FaceArray, System.Object NewSurfArray, System.Object SenseArray, System.Double Tolerance)
```

## Parameters

- `NFaces` (System.Int32): Number of faces to have surfaces replaced
- `FaceArray` (System.Object): Array of faces to have the surfaces replaced
- `NewSurfArray` (System.Object): Array of surfaces to be replaced in these faces
- `SenseArray` (System.Object): Array of the senses of each surface in NewSurfArray
- `Tolerance` (System.Double): Tolerance

## Return Value

True if operation is successful, false if not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 0.0

## See Also

- `IModeler.IReplaceSurfaces2`
