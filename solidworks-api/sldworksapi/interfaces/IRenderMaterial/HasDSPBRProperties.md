---
type: property
interface: IRenderMaterial
member: HasDSPBRProperties
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [ui]
readonly: true
---

# IRenderMaterial.HasDSPBRProperties

Gets whether this appearance has DSPBR properties.

## Signature

```csharp
System.Boolean HasDSPBRProperties {get;}
```

## Return Value

True if this appearance has DSPBR properties, false if not

## Remarks

If this property is true, use IRenderMaterial::GetDSPBRMaterial to obtain the DSPBRMaterial object.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
