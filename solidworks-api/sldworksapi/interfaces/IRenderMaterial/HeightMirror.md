---
type: property
interface: IRenderMaterial
member: HeightMirror
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.HeightMirror

Gets or sets whether to flip the appearance texture about the selected direction vertically.

## Signature

```csharp
System.Boolean HeightMirror {get; set;}
```

## Return Value

True to flip the appearance texture about the selected direction vertically, false to not

## Remarks

Call IRenderMaterial::WidthMirror to flip the appearance texture about the selected direction horizontally.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
