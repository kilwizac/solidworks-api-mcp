---
type: property
interface: IScaleFeatureData
member: ScaleZ
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IScaleFeatureData.ScaleZ

Gets or sets the scaling factor in the Z direction when uniform scaling is disabled.

## Signature

```csharp
System.Double ScaleZ {get; set;}
```

## Return Value

Z-direction scale factor

## Remarks

| To get or set... | Use... |
|---|---|
| Uniform scaling | IScaleFeatureData::IsUniform |
| All scale-related values in the same call | IScaleFeatureData::GetScale or IScaleFeatureData::SetScale |

NOTE: To get or set the scaling factor when uniform scaling is enabled, use IScaleFeatureData::ScaleUniform.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IScaleFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IScaleFeatureData.html)

## See Also

- `IScaleFeatureData.ScaleX`
- `IScaleFeatureData.ScaleY`
