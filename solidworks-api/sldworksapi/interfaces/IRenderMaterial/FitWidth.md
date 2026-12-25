---
type: property
interface: IRenderMaterial
member: FitWidth
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.FitWidth

Gets or sets whether to stretch the width of the appearance texture to the selected entity when mapping the appearance.

## Signature

```csharp
System.Boolean FitWidth {get; set;}
```

## Return Value

True to stretch the width of the appearance texture to the selected entity, false to not

## Remarks

Call IRenderMaterial::FitHeight to get or set whether to stretch the height of the appearance texture to the selected entity.

To stretch width and height of the appearance texture yourself, call IRenderMaterial::Width and IRenderMaterial::Height.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

See the "Add Decal" examples in IRenderMaterial::FileName.
