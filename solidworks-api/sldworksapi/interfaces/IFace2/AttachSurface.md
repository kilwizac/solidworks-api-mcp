---
type: method
interface: IFace2
member: AttachSurface
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents, geometry]
---

# IFace2.AttachSurface

Attaches a surface to this face.

## Signature

```csharp
System.Boolean AttachSurface(Surface SurfIn, System.Boolean SenseIn)
```

## Parameters

- `SurfIn` (Surface): Surface to attach to face
- `SenseIn` (System.Boolean): True if surface normal and face normal are in the same direction, false if surface normal and face normal are in opposite direction

## Return Value

True if surface is attached to face, false if not

## Remarks

To detach surfaces from faces, use IFace2::DetachSurface. Neither IFace2::AttachSurface nor IFace2::DetachSurface affect body topology.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4

## See Also

- `IFace2.GetSurface`
- `IFace2.IGetSurface`
- `IFace2.HasTextureCoordinates`
