---
type: method
interface: IFace2
member: GetShellType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.GetShellType

Gets the shell type for this face.

## Signature

```csharp
System.Int32 GetShellType()
```

## Return Value

Shell type:
- 0 = Open shell. For example, a face that belongs to a sheet (surface) body or reference surface.
- 1 = Internal shell. For example, a face that belongs to a cavity. Face helps define an internal volume.
- 2 = External shell. For example, a typical face on a solid body (helps "hold in" the body mass). This includes all external faces (faces belonging to bosses, pockets, holes, and so on).

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
