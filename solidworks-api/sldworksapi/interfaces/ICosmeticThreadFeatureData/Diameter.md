---
type: property
interface: ICosmeticThreadFeatureData
member: Diameter
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2003 SP1
categories: [features]
readonly: false
---

# ICosmeticThreadFeatureData.Diameter

Gets or sets the value of the diameter of the cosmetic thread.

## Signature

```csharp
System.Double Diameter {get; set;}
```

## Return Value

Depth of the diameter (see Remarks)

## Remarks

| If ICosmeticThreadFeatureData::DiameterType... | Then the value of Diameter is the... |
|---|---|
| swCosmeticThread_MajorDiameter; or -; swCosmeticThread_MinorDiameter | Diameter of the cosmetic thread |
| swCosmeticThread_ConicalOffset | Offset of the cosmetic thread from the edge of the conical hole |

## Availability

SOLIDWORKS 2003 SP1 and later

## Examples

- [ICosmeticThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ICosmeticThreadFeatureData.html)

## See Also

- `ICosmeticThreadFeatureData.DiameterType`
