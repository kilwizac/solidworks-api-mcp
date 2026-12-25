---
type: method
interface: IFace2
member: DetachSurface
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents, geometry]
---

# IFace2.DetachSurface

Detaches a surface from this face.

## Signature

```csharp
System.Boolean DetachSurface()
```

## Return Value

True if the surface is detached from this face, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

UseIFace2::AttachSurface to attach surfaces to faces. Neither IFace2::DetachFace nor IFace2::AttachFace affect body topology.

## See Also

- `IFace2.IGetSurface`
- `IFace2.GetSurface`
