---
type: property
interface: IRenderMaterial
member: ProjectionReference
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.ProjectionReference

Gets or sets the projection direction for mapping the appearance.

## Signature

```csharp
System.Int32 ProjectionReference {get; set;}
```

## Return Value

- 0 = XY

- 1 = ZX
- 2 = YZ
- 3 = Current View
- 4 = Selected Reference

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
