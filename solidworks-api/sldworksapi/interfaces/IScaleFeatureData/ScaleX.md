---
type: property
interface: IScaleFeatureData
member: ScaleX
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IScaleFeatureData.ScaleX

Gets or sets the scaling factor in the X direction when uniform scaling is disabled.

## Signature

```csharp
System.Double ScaleX {get; set;}
```

## Return Value

X-direction scale factor

## Remarks

| To get or set... | Use... |
|---|---|
| Uniform scaling | IScaleFeatureData::IsUniform |
| All scale-related values in the same call | IScaleFeatureData::GetScale or IScaleFeatureData::SetScale |

NOTE: To get or set the scaling factor when uniform scaling is enabled, use IScaleFeatureData::ScaleUniform.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

See IScaleFeatureData examples.

## See Also

- `IScaleFeatureData.ScaleY`
- `IScaleFeatureData.ScaleZ`
