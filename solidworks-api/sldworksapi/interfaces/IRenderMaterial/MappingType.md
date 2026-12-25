---
type: property
interface: IRenderMaterial
member: MappingType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.MappingType

Gets or sets the mapping type for this appearance.

## Signature

```csharp
System.Int32 MappingType {get; set;}
```

## Return Value

- 0 = Surface

- 1 = Projection
- 2 = Spherical
- 3 = Cylindrical
- 4 = Automatic

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

See the "Add Decal" examples in IRenderMaterial::FileName.
